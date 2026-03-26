import { getMySqlStatus } from "../db/mysql.js";

export async function getSystemStatus(config, storage) {
    return {
        storage,
        mysql: await getMySqlStatus(),
        integrations: {
            email: Boolean(
                config.smtpHost &&
                config.smtpPort &&
                config.smtpUser &&
                config.smtpPass &&
                config.adminEmail
            ),
            whatsapp: Boolean(
                config.twilioAccountSid &&
                config.twilioAuthToken &&
                config.twilioWhatsappFrom &&
                config.twilioWhatsappTo
            ),
            crm: Boolean(config.crmWebhookUrl)
        }
    };
}
