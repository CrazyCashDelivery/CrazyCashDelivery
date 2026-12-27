const fs = require("node:fs");
const path = require("node:path");

const appJsonPath = path.join(process.cwd(), "app.json");
if (!fs.existsSync(appJsonPath)) {
  throw new Error("app.json was not found after extracting the mobile source archive.");
}

const appConfig = JSON.parse(fs.readFileSync(appJsonPath, "utf8"));
appConfig.extra = appConfig.extra || {};
appConfig.extra.eas = appConfig.extra.eas || {};
appConfig.extra.eas.projectId = "b182b5ff-71d9-45ed-b4a2-c40b581d7be8";

fs.writeFileSync(appJsonPath, JSON.stringify(appConfig, null, 2) + "\n");
console.log("Linked Crazy Cash Delivery to the supplied Expo project ID.");
