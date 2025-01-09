const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.ethereal.email",
  port: 587,
  auth: {
    user: "ayana.johnson2@ethereal.email",
    pass: "3PHJ8tF7fHxacCUk2y",
  },
});

const sendOtp = async (toEmail, otp) => {
  try {
    await transporter.sendMail({
      from: "ayana.johnson2@ethereal.email",
      to: toEmail,
      subject: "Your OTP",
      text: `Your OTP is ${otp}`,
    });
    console.log("OTP sent successfully");
  } catch (error) {
    console.error("Error sending OTP:", error.message);
    throw error;
  }
};

module.exports = sendOtp;
