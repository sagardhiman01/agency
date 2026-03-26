import nodemailer from "nodemailer";

export async function sendEmailNotification(config, lead) {
    if (
        !config.smtpHost ||
        !config.smtpUser ||
        !config.smtpPass ||
        !config.smtpPort ||
        !config.adminEmail
    ) {
        return null;
    }

    const transporter = nodemailer.createTransport({
        host: config.smtpHost,
        port: config.smtpPort,
        secure: config.smtpPort === 465,
        auth: {
            user: config.smtpUser,
            pass: config.smtpPass
        }
    });

    await transporter.sendMail({
        from: config.smtpFrom || config.smtpUser,
        to: config.adminEmail,
        replyTo: lead.email,
        subject: `New MAC Lead: ${lead.service}`,
        text: [
            `Lead ID: ${lead.id}`,
            `Name: ${lead.name}`,
            `Email: ${lead.email}`,
            `Service: ${lead.service}`,
            `Status: ${lead.status}`,
            "",
            "Project brief:",
            lead.project,
            "",
            `Received at: ${lead.receivedAt}`
        ].join("\n")
    });

    return "email";
}

export async function sendWhatsAppNotification(config, lead) {
    if (
        !config.twilioAccountSid ||
        !config.twilioAuthToken ||
        !config.twilioWhatsappFrom ||
        !config.twilioWhatsappTo
    ) {
        return null;
    }

    const response = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${config.twilioAccountSid}/Messages.json`,
        {
            method: "POST",
            headers: {
                Authorization: `Basic ${Buffer.from(
                    `${config.twilioAccountSid}:${config.twilioAuthToken}`
                ).toString("base64")}`,
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({
                From: config.twilioWhatsappFrom,
                To: config.twilioWhatsappTo,
                Body: [
                    "New MAC lead",
                    `Name: ${lead.name}`,
                    `Service: ${lead.service}`,
                    `Email: ${lead.email}`,
                    `Project: ${lead.project}`
                ].join("\n")
            })
        }
    );

    if (!response.ok) {
        throw new Error(`WhatsApp failed with status ${response.status}`);
    }

    return "whatsapp";
}

export async function forwardLeadToCrm(config, lead) {
    if (!config.crmWebhookUrl) {
        return null;
    }

    const response = await fetch(config.crmWebhookUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            source: "mac-website",
            lead
        })
    });

    if (!response.ok) {
        throw new Error(`CRM webhook failed with status ${response.status}`);
    }

    return "crm";
}

export async function notifyLead(config, lead) {
    const results = await Promise.allSettled([
        sendEmailNotification(config, lead),
        sendWhatsAppNotification(config, lead),
        forwardLeadToCrm(config, lead)
    ]);

    const channels = ["saved locally"];

    results.forEach((result) => {
        if (result.status === "fulfilled" && result.value) {
            channels.push(result.value);
            return;
        }

        if (result.status === "rejected") {
            console.error("Lead forwarding failed:", result.reason);
        }
    });

    return channels;
}
