const sgMail = require("@sendgrid/mail");

const sendOtp = async (toEmail, otp) => {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);

  const msg = {
    to: toEmail, // Change to your recipient
    from: "contactmockmate@gmail.com", // Change to your verified sender
    subject: "Verification OTP",
    text: `Your OTP ${otp}`,
  };
  sgMail
    .send(msg)
    .then(() => {
      console.log("Email sent");
    })
    .catch((error) => {
      console.error(error);
    });
};

module.exports = sendOtp;
