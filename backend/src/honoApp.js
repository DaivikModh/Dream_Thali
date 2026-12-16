const { Hono } = require("hono");
const { cors } = require("hono/cors");
const { adapt } = require("./honoAdapter");
const { createRequestDb } = require("../config/db");
const { runWithRequestContext } = require("../utils/runtimeEnv");
const { createRateLimitMiddleware } = require("../middlewares/rateLimit");

// Middlewares
const authenticate = require("../middlewares/auth");
const {
  requireAdmin,
  requireOwnerOrStaff,
  requireOwnerOnly,
  requireManagerOrAbove,
  requireRiderOrAbove,
  requireCustomer,
} = require("../middlewares/roles");
const {
  handleSingleImageUpload,
  validateRequestImages,
} = require("../middlewares/upload");

// Controllers & Services
const AuthController = require("../controllers/authController");
const AdminController = require("../controllers/adminController");
const OwnerController = require("../controllers/ownerController");
const CustomerController = require("../controllers/customerController");
const NotificationController = require("../controllers/notificationController");
const AppController = require("../controllers/appController");
const MailService = require("../services/mailService");
const { normalizeEmail, isValidEmail } = require("../utils/validation");
const { getR2Bucket, uploadImageToR2, getImageFromR2 } = require("../services/r2StorageService");

function createHonoApp() {
  const app = new Hono();

  // CORS
  app.use(
    "*",
    cors({
      origin: "*",
      allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowHeaders: ["Content-Type", "Authorization"],
    })
  );

  // Request-scoped Hyperdrive DB & Cloudflare env context
  app.use("*", async (c, next) => {
    const requestDb = createRequestDb(c.env);
    try {
      await runWithRequestContext({ env: c.env || {}, db: requestDb }, async () => {
        await next();
      });
    } finally {
      await requestDb.close();
    }
  });

  // Centralized error handler
  app.onError((err, c) => {
    console.error("Unhandled Worker error:", err);
    return c.json(
      {
        success: false,
        message: "An internal server error occurred",
      },
      500
    );
  });

  // ============================================================
  // R2-backed Image Retrieval (/uploads/* and /api/uploads/*)
  // ============================================================
  async function handleImageGet(c) {
    try {
      const folder = c.req.param("folder");
      const file = c.req.param("file");
      const r2Bucket = getR2Bucket(c.env);
      const result = await getImageFromR2(r2Bucket, folder, file);
      if (!result || !result.object || !result.object.body) {
        return c.json({ success: false, message: "Image not found" }, 404);
      }

      const headers = new Headers({
        "Content-Type": result.contentType,
        "Cache-Control": result.cacheControl,
      });
      if (typeof result.object.size === "number") {
        headers.set("Content-Length", String(result.object.size));
      }
      return new Response(result.object.body, { status: 200, headers });
    } catch (err) {
      console.error("Image retrieval error:", err.message);
      return c.json({ success: false, message: "Error retrieving image" }, 500);
    }
  }

  app.get("/uploads/:folder/:file", handleImageGet);
  app.get("/api/uploads/:folder/:file", handleImageGet);

  // ============================================================
  // Health, Mail Diagnostics & Public Recovery Page
  // ============================================================
  app.get("/api/health", (c) => {
    return c.json({
      status: "healthy",
      timestamp: new Date().toISOString(),
      service: "Dream Thali API",
    });
  });

  app.get("/api/health/db", async (c) => {
    const db = require("../config/db");
    let client = null;
    try {
      client = await db.getClient();
      const result = await client.query("SELECT 1 AS ok");
      const ok = result.rows?.[0]?.ok === 1;
      return c.json(
        {
          success: ok,
          database: ok ? "connected" : "unexpected_response",
          timestamp: new Date().toISOString(),
        },
        ok ? 200 : 503
      );
    } catch (err) {
      console.error("Database health check failed:", err.code || err.message);
      return c.json(
        {
          success: false,
          database: "unavailable",
          message: "Database connection check failed.",
        },
        503
      );
    } finally {
      if (client && typeof client.release === "function") {
        await client.release();
      }
    }
  });

  app.get("/api/health/mail", (c) => {
    const mailConfig = MailService.getDiagnosticSummary(c.env);
    return c.json(
      {
        success: mailConfig.configured,
        mailConfig,
      },
      mailConfig.configured ? 200 : 503
    );
  });

  const testEmailRateLimit = createRateLimitMiddleware({
    keyPrefix: "test_email",
    maxHits: 10,
    windowMs: 15 * 60 * 1000,
    message: "Too many test email requests. Please wait a few minutes.",
  });

  const handleTestEmail = adapt(testEmailRateLimit, async (req, res) => {
    const rawTo = String(req.query.email || req.query.to || "").trim();
    const to = normalizeEmail(rawTo);
    if (!to || !isValidEmail(to)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email in the URL query parameter, e.g. ?email=you@example.com",
      });
    }

    const mailConfig = MailService.getDiagnosticSummary(req.env);
    if (!mailConfig.configured) {
      return res.status(503).json({
        success: false,
        message: "Mail service is not configured on the server (check GMAIL_USER and GOOGLE_* OAuth variables).",
        mailConfig,
      });
    }

    try {
      const info = await MailService.sendMail({
        to,
        subject: "Dream Thali — Gmail API Test Email",
        text: `Hello!\n\nThis is a test email from the Dream Thali backend sent at ${new Date().toISOString()} via Gmail API (OAuth 2.0 over HTTPS).\n\n— Dream Thali`,
        html: `<div style="font-family: Arial, sans-serif; max-width: 520px; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #FF6B2C; margin-top: 0;">Dream Thali Gmail API Test</h2>
          <p>Your backend Gmail API OAuth 2.0 email configuration is working!</p>
          <p style="font-size: 13px; color: #666;">Sent at: ${new Date().toISOString()}</p>
        </div>`,
      });

      return res.json({
        success: true,
        message: `Test email sent successfully to ${to}`,
        to,
        messageId: info?.messageId || null,
        mailConfig,
      });
    } catch (err) {
      console.error("Test email delivery failed:", err.message);
      return res.status(502).json({
        success: false,
        message: "Failed to send test email",
        error: err.message,
        mailConfig,
      });
    }
  });

  app.get("/api/test-email", handleTestEmail);
  app.get("/api/health/test-email", handleTestEmail);

  app.get("/recovery", (c) => {
    return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Dream Thali — Password Recovery</title>
  <style>
    body { font-family: Arial, sans-serif; background: #fff9f6; color: #222; margin: 0; padding: 32px 16px; }
    .card { max-width: 460px; margin: 0 auto; background: #fff; border: 1px solid #f0dfd6; border-radius: 14px; padding: 28px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); }
    h1 { color: #FF6B2C; font-size: 22px; margin-top: 0; }
    p { line-height: 1.5; color: #444; }
    .tip { background: #FFF4EE; border-left: 4px solid #FF6B2C; padding: 12px 14px; border-radius: 6px; font-size: 14px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Dream Thali Password Recovery</h1>
    <p>Copy the 6-digit verification code from your email and enter it in the <strong>Reset Password</strong> screen inside the Dream Thali app.</p>
    <div class="tip">For your security, recovery codes expire in 10 minutes and are never placed in web links.</div>
  </div>
</body>
</html>`);
  });

  // ============================================================
  // /api/app (Public APK Version & Download)
  // ============================================================
  app.get("/api/app/version", adapt(AppController.getAppVersion));
  app.get("/api/app/download", async (c) => {
    // Stream R2 body directly in Workers when ?direct=1 or non-HTML client
    const r2Bucket = getR2Bucket(c.env);
    const { headApkFromR2, getApkFromR2 } = require("../services/r2StorageService");
    const r2Head = await headApkFromR2(r2Bucket);
    const releaseUrl = !r2Head ? AppController.getConfiguredReleaseUrl(c.env) : null;

    if (!r2Head && !releaseUrl) {
      return c.json(
        { success: false, message: "The latest app release is currently unavailable." },
        404
      );
    }

    const direct = c.req.query("direct") === "1" || c.req.query("raw") === "1";
    const accept = c.req.header("accept") || "";
    if (!direct && accept.includes("text/html")) {
      return new Response(AppController.renderOneShotDownloadPage(), {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    if (!r2Head && releaseUrl) {
      return c.redirect(releaseUrl, 302);
    }

    const r2Obj = await getApkFromR2(r2Bucket);
    if (!r2Obj || !r2Obj.body) {
      return c.json(
        { success: false, message: "The latest app release is currently unavailable." },
        404
      );
    }

    const headers = new Headers({
      "Content-Type": "application/vnd.android.package-archive",
      "Content-Disposition": `attachment; filename="${AppController.APK_FILENAME}"`,
    });
    if (typeof r2Obj.size === "number") {
      headers.set("Content-Length", String(r2Obj.size));
    }
    return new Response(r2Obj.body, { status: 200, headers });
  });

  // ============================================================
  // /api/auth
  // ============================================================
  const recoveryRateLimit = createRateLimitMiddleware({
    keyPrefix: "auth_recovery",
    maxHits: 15,
    windowMs: 15 * 60 * 1000,
    message: "Too many recovery requests. Please try again later.",
  });

  app.post(
    "/api/auth/avatar",
    adapt(
      handleSingleImageUpload(null, "avatar", async (req, res) => {
        if (!req.file) {
          return res.status(400).json({ success: false, message: "No avatar image provided" });
        }
        try {
          const uploaded = await uploadImageToR2(getR2Bucket(req), req.file, {
            folder: "avatars",
            entityPrefix: "user",
            entityId: "guest",
          });
          return res.status(201).json({ success: true, avatar_url: uploaded.url });
        } catch (err) {
          return res.status(err.statusCode || 500).json({
            success: false,
            message: err.message || "Error uploading avatar",
          });
        }
      })
    )
  );
  app.post(
    "/api/auth/profile/avatar",
    adapt(authenticate, handleSingleImageUpload(null, "avatar", AuthController.uploadProfileAvatar))
  );
  app.delete("/api/auth/profile/avatar", adapt(authenticate, AuthController.deleteProfileAvatar));
  app.post("/api/auth/register", adapt(AuthController.registerCustomer));
  app.post(
    "/api/auth/register-owner",
    adapt((req, res, next) => {
      if (req.is("multipart/form-data")) {
        const magicErr = validateRequestImages(req);
        if (magicErr) {
          return res.status(400).json({ success: false, message: magicErr });
        }
      }
      return next();
    }, AuthController.registerOwner)
  );
  app.post("/api/auth/login", adapt(AuthController.login));
  app.get("/api/auth/me", adapt(authenticate, AuthController.getMe));
  app.put("/api/auth/profile", adapt(authenticate, AuthController.updateProfile));
  app.post("/api/auth/email/send-otp", adapt(authenticate, AuthController.sendEmailVerificationOtp));
  app.post("/api/auth/email/verify-otp", adapt(authenticate, AuthController.verifyEmailOtp));
  app.post("/api/auth/forgot-password", adapt(recoveryRateLimit, AuthController.forgotPassword));
  app.post("/api/auth/reset-password", adapt(recoveryRateLimit, AuthController.resetPassword));

  // ============================================================
  // /api/admin
  // ============================================================
  app.get("/api/admin/restaurants", adapt(authenticate, requireAdmin, AdminController.getRestaurants));
  app.put("/api/admin/restaurants/:id", adapt(authenticate, requireAdmin, AdminController.updateRestaurantAndOwner));
  app.post(
    "/api/admin/restaurants/:id/photo",
    adapt(authenticate, requireAdmin, handleSingleImageUpload(null, "photo", AdminController.uploadRestaurantPhoto))
  );
  app.delete("/api/admin/restaurants/:id/photo", adapt(authenticate, requireAdmin, AdminController.deleteRestaurantPhoto));
  app.post(
    "/api/admin/restaurants/:id/reset-owner-password",
    adapt(authenticate, requireAdmin, AdminController.resetOwnerPassword)
  );
  app.post("/api/admin/restaurants/:id/approve", adapt(authenticate, requireAdmin, AdminController.approveRestaurant));
  app.post("/api/admin/restaurants/:id/status", adapt(authenticate, requireAdmin, AdminController.updateRestaurantStatus));
  app.post("/api/admin/restaurants/:id/verify-upi", adapt(authenticate, requireAdmin, AdminController.verifyUpi));
  app.get("/api/admin/stats", adapt(authenticate, requireAdmin, AdminController.getStats));

  // ============================================================
  // /api/owner
  // ============================================================
  app.get("/api/owner/restaurant", adapt(authenticate, requireOwnerOrStaff, OwnerController.getRestaurant));
  app.put("/api/owner/restaurant", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.updateRestaurant));
  app.post(
    "/api/owner/restaurant/photo",
    adapt(
      authenticate,
      requireOwnerOrStaff,
      requireOwnerOnly,
      handleSingleImageUpload(null, "photo", OwnerController.uploadRestaurantPhoto)
    )
  );
  app.delete(
    "/api/owner/restaurant/photo",
    adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.deleteRestaurantPhoto)
  );

  // Addon Categories
  app.get("/api/owner/addon-categories", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getAddonCategories));
  app.post("/api/owner/addon-categories", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.createAddonCategory));
  app.put("/api/owner/addon-categories/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.updateAddonCategory));
  app.delete("/api/owner/addon-categories/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.deleteAddonCategory));
  app.patch(
    "/api/owner/addon-categories/:id/visibility",
    adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.toggleAddonCategoryVisibility)
  );

  // Categories
  app.get("/api/owner/categories", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getCategories));
  app.post("/api/owner/categories", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.createCategory));

  // Catalogue
  app.get("/api/owner/catalogue", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getCatalogue));
  app.post("/api/owner/catalogue", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.createFoodItem));
  app.put("/api/owner/catalogue/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.updateFoodItem));
  app.delete("/api/owner/catalogue/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.deleteFoodItem));
  app.patch(
    "/api/owner/catalogue/:id/visibility",
    adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.toggleFoodItemVisibility)
  );
  app.post(
    "/api/owner/catalogue/:id/photo",
    adapt(
      authenticate,
      requireOwnerOrStaff,
      requireManagerOrAbove,
      handleSingleImageUpload(null, "photo", OwnerController.uploadDishPhoto)
    )
  );
  app.delete(
    "/api/owner/catalogue/:id/photo",
    adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.deleteDishPhoto)
  );

  // Templates
  app.get("/api/owner/templates", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getTemplates));
  app.get("/api/owner/templates/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getTemplateById));
  app.post("/api/owner/templates", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.createTemplate));
  app.put("/api/owner/templates/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.updateTemplate));

  // Daily Menus (static routes before :id)
  app.get("/api/owner/menus", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getDailyMenus));
  app.get("/api/owner/menus/history", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getMenuHistory));
  app.get("/api/owner/menus/date/:date", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getDailyMenuByDate));
  app.get("/api/owner/menus/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getDailyMenuById));
  app.post("/api/owner/menus/draft", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.createDailyMenuDraft));
  app.put("/api/owner/menus/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.updateDailyMenu));
  app.post("/api/owner/menus/:id/publish", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.publishDailyMenu));
  app.post("/api/owner/menus/:id/unpublish", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.unpublishDailyMenu));
  app.delete("/api/owner/menus/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.deleteDailyMenuDraft));

  // Customers & Settlement
  app.get("/api/owner/customers", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getCustomers));
  app.get("/api/owner/customers/:customerId/details", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getCustomerDetails));
  app.post("/api/owner/customers/:customerId/collect-payment", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.collectCustomerPayment));

  // Orders & Delivery
  app.get("/api/owner/orders", adapt(authenticate, requireOwnerOrStaff, requireRiderOrAbove, OwnerController.getOrders));
  app.post("/api/owner/orders/manual", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.createManualOrder));
  app.post("/api/owner/orders/:id/deliver-cod", adapt(authenticate, requireOwnerOrStaff, requireRiderOrAbove, OwnerController.deliverCodOrder));
  app.post("/api/owner/orders/:id/deliver-pending", adapt(authenticate, requireOwnerOrStaff, requireRiderOrAbove, OwnerController.deliverPendingOrder));
  app.post("/api/owner/orders/:id/deliver", adapt(authenticate, requireOwnerOrStaff, requireRiderOrAbove, OwnerController.deliverOnlineOrder));
  app.post("/api/owner/orders/:id/verify-upi", adapt(authenticate, requireOwnerOrStaff, requireRiderOrAbove, OwnerController.verifyUpiPayment));
  app.post("/api/owner/upi-notification-event", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.processUpiNotificationEvent));
  app.post("/api/owner/orders/:id/cancel", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.cancelOrder));
  app.post("/api/owner/orders/:id/revive", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.reviveOrder));

  // Staff Management
  app.get("/api/owner/staff", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.getStaff));
  app.post("/api/owner/staff", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.createStaff));
  app.put("/api/owner/staff/:id", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.updateStaff));
  app.post("/api/owner/staff/:id/reset-password", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.resetStaffPassword));
  app.patch("/api/owner/staff/:id/deactivate", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.deactivateStaff));
  app.patch("/api/owner/staff/:id/activate", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.activateStaff));

  // Reports
  app.get("/api/owner/reports", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getDailyReports));
  app.get("/api/owner/reports/daily", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getDailyReports));
  app.get("/api/owner/reports/orders", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getOrders));

  // ============================================================
  // /api/customer
  // ============================================================
  app.get("/api/customer/restaurant", adapt(authenticate, requireCustomer, CustomerController.getLinkedRestaurant));
  app.get("/api/customer/approved-restaurants", adapt(authenticate, requireCustomer, CustomerController.getApprovedRestaurants));
  app.post("/api/customer/link-restaurant", adapt(authenticate, requireCustomer, CustomerController.linkRestaurant));
  app.get("/api/customer/addresses", adapt(authenticate, requireCustomer, CustomerController.getAddresses));
  app.post("/api/customer/addresses", adapt(authenticate, requireCustomer, CustomerController.addAddress));
  app.put("/api/customer/addresses/:id", adapt(authenticate, requireCustomer, CustomerController.updateAddress));
  app.delete("/api/customer/addresses/:id", adapt(authenticate, requireCustomer, CustomerController.deleteAddress));
  app.get("/api/customer/menu/today", adapt(authenticate, requireCustomer, CustomerController.getTodayMenu));
  app.post("/api/customer/orders", adapt(authenticate, requireCustomer, CustomerController.placeOrder));
  app.get("/api/customer/orders", adapt(authenticate, requireCustomer, CustomerController.getOrders));
  app.get("/api/customer/orders/:id", adapt(authenticate, requireCustomer, CustomerController.getOrderById));
  app.post("/api/customer/orders/:id/verify-payment", adapt(authenticate, requireCustomer, CustomerController.confirmUpiPayment));

  // ============================================================
  // /api/notifications
  // ============================================================
  app.get("/api/notifications", adapt(authenticate, NotificationController.getNotifications));
  app.patch("/api/notifications/:id/read", adapt(authenticate, NotificationController.markAsRead));
  app.post("/api/notifications/read-all", adapt(authenticate, NotificationController.markAllAsRead));
  app.post("/api/notifications/device-token", adapt(authenticate, NotificationController.registerDeviceToken));

  return app;
}

module.exports = { createHonoApp };
