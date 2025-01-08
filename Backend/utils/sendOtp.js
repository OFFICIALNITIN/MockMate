const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false, // Use true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const sendOtp = async (toEmail, otp) => {
  try {
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: toEmail,
      subject: 'OTP Verification',
      text: `Your OTP is ${otp}. It is valid for 2 minutes.`,
    };

    await transporter.sendMail(mailOptions);
    console.log('OTP sent successfully');
  } catch (error) {
    console.error('Error sending OTP:', error.message);
    throw error;
  }
};

module.exports = sendOtp;
