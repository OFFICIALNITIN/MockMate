const {
  EmailClient,
  KnownEmailSendStatus,
} = require("@azure/communication-email");
const { AzureKeyCredential } = require("@azure/core-auth");
require("dotenv").config();

const sendOtp = async (toEmail, otp) => {
  try {
    // Initialize Azure Email Client
    const key = new AzureKeyCredential(process.env.AZURE_COMMUNICATION_KEY);
    const endpoint = process.env.AZURE_COMMUNICATION_ENDPOINT;
    const emailClient = new EmailClient(endpoint, key);

    // Prepare the email message
    const emailMessage = {
      senderAddress: process.env.AZURE_SENDER_EMAIL,
      content: {
        subject: "Verification OTP",
        plainText: `Your OTP is: ${otp}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">MockMate - Email Verification</h2>
            <p>Your One-Time Password (OTP) for verification is:</p>
            <div style="background-color: #f0f0f0; padding: 20px; text-align: center; font-size: 24px; font-weight: bold; color: #007bff; border-radius: 5px; margin: 20px 0;">
              ${otp}
            </div>
            <p style="color: #666;">This OTP will expire in 10 minutes. Please do not share this code with anyone.</p>
            <p>Best regards,<br>The MockMate Team</p>
          </div>
        `,
      },
      recipients: {
        to: [
          {
            address: toEmail,
            displayName: "MockMate User",
          },
        ],
      },
    };

    // Send the email
    const poller = await emailClient.beginSend(emailMessage);
    const result = await poller.pollUntilDone();

    if (result.status === KnownEmailSendStatus.Succeeded) {
      console.log("Email sent successfully");
      return { success: true, messageId: result.id };
    } else {
      console.error("Failed to send email:", result.error);
      return { success: false, error: result.error };
    }
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error: error.message };
  }
};

module.exports = sendOtp;
