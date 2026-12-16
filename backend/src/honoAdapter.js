/**
 * Lightweight Express-compatible (req, res, next) adapter for Hono on Cloudflare Workers.
 * Preserves all existing controller/middleware signatures while using Web Standard Request/Response.
 */
async function buildReqFromHono(c) {
  const headersObj = {};
  c.req.raw.headers.forEach((value, key) => {
    headersObj[key.toLowerCase()] = value;
  });

  const contentType = (headersObj["content-type"] || "").toLowerCase();
  let body = {};
  const filesByField = {};
  let firstFile = null;

  if (c.req.method !== "GET" && c.req.method !== "HEAD") {
    if (contentType.includes("application/json")) {
      body = await c.req.json().catch(() => ({}));
      if (!body || typeof body !== "object") body = {};
    } else if (contentType.includes("multipart/form-data")) {
      const formData = await c.req.formData().catch(() => null);
      if (formData) {
        for (const [key, val] of formData.entries()) {
          if (val && typeof val === "object" && typeof val.arrayBuffer === "function") {
            const ab = await val.arrayBuffer();
            const fileObj = {
              fieldname: key,
              originalname: val.name || "upload.bin",
              mimetype: val.type || "application/octet-stream",
              size: ab.byteLength,
              buffer: Buffer.from(ab),
            };
            if (!filesByField[key]) filesByField[key] = [];
            filesByField[key].push(fileObj);
            if (!firstFile) firstFile = fileObj;
          } else {
            body[key] = val;
          }
        }
      }
    } else if (contentType.includes("application/x-www-form-urlencoded")) {
      body = await c.req.parseBody().catch(() => ({}));
    }
  }

  return {
    method: c.req.method,
    url: c.req.url,
    path: c.req.path,
    headers: headersObj,
    params: c.req.param(),
    query: c.req.query(),
    body,
    file: firstFile,
    files: Object.keys(filesByField).length > 0 ? filesByField : undefined,
    ip: headersObj["cf-connecting-ip"] || headersObj["x-forwarded-for"] || "unknown",
    env: c.env,
    R2_BUCKET: c.env?.R2_BUCKET || null,
    is(type) {
      return contentType.includes(String(type || "").toLowerCase());
    },
    on() {},
  };
}

function adapt(...handlers) {
  return async (c) => {
    const req = await buildReqFromHono(c);
    let response = null;
    let statusCode = 200;
    const resHeaders = new Headers();

    const res = {
      headersSent: false,
      writableEnded: false,
      status(code) {
        statusCode = code;
        return res;
      },
      setHeader(name, value) {
        resHeaders.set(name, String(value));
        return res;
      },
      set(name, value) {
        resHeaders.set(name, String(value));
        return res;
      },
      json(data) {
        if (!resHeaders.has("Content-Type")) {
          resHeaders.set("Content-Type", "application/json; charset=utf-8");
        }
        res.headersSent = true;
        res.writableEnded = true;
        response = new Response(JSON.stringify(data), {
          status: statusCode,
          headers: resHeaders,
        });
        return response;
      },
      send(payload) {
        res.headersSent = true;
        res.writableEnded = true;
        if (payload && typeof payload === "object" && !Buffer.isBuffer(payload) && !(payload instanceof Uint8Array)) {
          if (!resHeaders.has("Content-Type")) {
            resHeaders.set("Content-Type", "application/json; charset=utf-8");
          }
          response = new Response(JSON.stringify(payload), {
            status: statusCode,
            headers: resHeaders,
          });
        } else {
          response = new Response(payload ?? "", {
            status: statusCode,
            headers: resHeaders,
          });
        }
        return response;
      },
      redirect(statusOrUrl, maybeUrl) {
        res.headersSent = true;
        res.writableEnded = true;
        if (typeof statusOrUrl === "number") {
          response = Response.redirect(maybeUrl, statusOrUrl);
        } else {
          response = Response.redirect(statusOrUrl, 302);
        }
        return response;
      },
      on() {},
      destroy() {},
    };

    for (const handler of handlers) {
      if (response) break;
      let nextCalled = false;
      await new Promise((resolve, reject) => {
        const next = (err) => {
          if (err) return reject(err);
          nextCalled = true;
          resolve();
        };
        Promise.resolve(handler(req, res, next))
          .then(() => {
            if (!nextCalled || response) resolve();
          })
          .catch(reject);
      });
    }

    if (response) return response;
    return c.json({ success: false, message: "Empty response from handler" }, 500);
  };
}

module.exports = { adapt };
