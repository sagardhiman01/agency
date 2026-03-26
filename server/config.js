import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, ".env") });
dotenv.config({ path: path.resolve(__dirname, "../.env") });

export const paths = {
  serverRoot: __dirname,
  dataDir: path.resolve(__dirname, "data"),
  leadStorePath: path.resolve(__dirname, "data/leads.json"),
  siteContentPath: path.resolve(__dirname, "data/site-content.json"),
  clientDistPath: path.resolve(__dirname, "../client/dist"),
  uploadsPath: path.resolve(__dirname, "data/uploads"),
  uploadsUrl: "/uploads"
};


export const config = {
  port: Number(process.env.PORT || 5000),
  adminEmail: process.env.ADMIN_EMAIL || "",
  adminUsername: process.env.ADMIN_USERNAME || "admin",
  adminPassword: process.env.ADMIN_PASSWORD || "",
  authJwtSecret: process.env.AUTH_JWT_SECRET || "change-this-jwt-secret",
  authCookieName: process.env.AUTH_COOKIE_NAME || "mac_session",
  authSessionDays: Number(process.env.AUTH_SESSION_DAYS || 7),
  nodeEnv: process.env.NODE_ENV || "development",
  mysqlHost: process.env.MYSQL_HOST || "",
  mysqlPort: Number(process.env.MYSQL_PORT || 3306),
  mysqlUser: process.env.MYSQL_USER || "",
  mysqlPassword: process.env.MYSQL_PASSWORD || "",
  mysqlDatabase: process.env.MYSQL_DATABASE || "mac_agency",
  mysqlTableLeads: process.env.MYSQL_TABLE_LEADS || "leads",
  smtpHost: process.env.SMTP_HOST || "",
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpUser: process.env.SMTP_USER || "",
  smtpPass: process.env.SMTP_PASS || "",
  smtpFrom: process.env.SMTP_FROM || "",
  crmWebhookUrl: process.env.CRM_WEBHOOK_URL || process.env.LEAD_WEBHOOK_URL || "",
  twilioAccountSid: process.env.TWILIO_ACCOUNT_SID || "",
  twilioAuthToken: process.env.TWILIO_AUTH_TOKEN || "",
  twilioWhatsappFrom: process.env.TWILIO_WHATSAPP_FROM || "",
  twilioWhatsappTo: process.env.TWILIO_WHATSAPP_TO || "",
  contactRateLimitWindowMs: 15 * 60 * 1000,
  contactRateLimitMax: 5
};
