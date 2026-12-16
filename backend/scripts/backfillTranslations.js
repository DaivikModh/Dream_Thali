const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });
const db = require("../config/db");
const translationService = require("../services/translationService");

async function main() {
  console.log("Running standalone translation backfill...");
  await translationService.backfillTranslations(db);
  console.log("Translation backfill completed.");
  process.exit(0);
}

main().catch((err) => {
  console.error("Translation backfill failed:", err);
  process.exit(1);
});
