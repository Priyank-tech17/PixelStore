const { BrevoClient } = require("@getbrevo/brevo");


console.log("BREVO_API_KEY:", process.env.BREVO_API_KEY);

const brevo = new BrevoClient({
    apiKey: process.env.BREVO_API_KEY,
});



const sendEmail = async (toEmail, subject, htmlContent) => {
    try {
        await brevo.transactionalEmails.sendTransacEmail({
            sender: {
                name: "PixelStore",
                email: "priyankkansodiya@gmail.com",
            },
            to: [
                {
                    email: toEmail
                }
            ],
            subject,
            htmlContent
        });

        console.log("✅ Email sent successfully");

    } catch (error) {
        console.log("❌ Brevo Error:");
        console.log(error);
        throw error;
    }
};

module.exports = sendEmail;