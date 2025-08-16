const nodemailer = require("nodemailer");

// Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendMail = async (to, subject, text) => {
  try {
    await transporter.sendMail({
      from: `"My App" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
    });
    console.log("Email sent successfully");
  } catch (err) {
    console.error("Email send error:", err);
  }
};

module.exports = sendMail;

// const APIKey = "re_HfDvxUoo_CUe1UMmQzfxrugAcLz2PfPPS";

// const { Resend } = require("resend");

// const resend = new Resend(APIKey);
// resend.apiKeys.create({ name: "Production" });

// const sendEmail = async (email, name) => {
//   try {
//     const response = await resend.emails.send({
//       from: email, // ✅ verified Gmail
//       to: "aramjay29@gmail.com", // ✅ can be the same
//       subject: "TThanks for joining",
//       text: `Hi ${name}, welcome to our service!`,
//     });
//     console.log("Email sent:", response);
//   } catch (error) {
//     console.error("Error sending email:", error);
//   }
// };

// module.exports = {
//   sendEmail,
// };

// const { htmlToText } = require("html-to-text");
// const { sendEmail } = require("./sendEmail");

// const sendAccountCreatedEmail = async (email, name) => {
//   const subject = "Welcome to Task Manager!";
//   const htmlContent = `
//     <h1>Welcome, ${name}!</h1>
//     <p>Your account has been successfully created.</p>
//     <p>Thank you for joining us!</p>
//   `;

//   await sendEmail({
//     to: "aramjay29@gmail.com",
//     subject,
//     html: htmlContent,
//     text: htmlToText(htmlContent),
//   });
// };

// const sendAccountDeletedEmail = async (email, name) => {
//   const subject = "Account Deleted";
//   const htmlContent = `
//     <h1>Goodbye, ${name}!</h1>
//     <p>Your account has been successfully deleted.</p>
//     <p>We're sorry to see you go!</p>
//   `;

//   await sendEmail({
//     to: email,
//     subject,
//     html: htmlContent,
//     text: htmlToText(htmlContent),
//   });
// }

// const sendAccountUpdatedEmail = async (email, name) => {
//   const subject = "Account Updated";
//   const htmlContent = `
//     <h1>Hi ${name},</h1>
//     <p>Your account details have been successfully updated.</p>
//     <p>If you did not make this change, please contact support immediately.</p>
//   `;

//   await sendEmail({
//     to: email,
//     subject,
//     html: htmlContent,
//     text: htmlToText(htmlContent),
//   });
// }

// module.exports = {
//   sendAccountCreatedEmail,
//     sendAccountDeletedEmail,
//     sendAccountUpdatedEmail,
//     resendAPIKey,
//     resend,
//     sendEmail
// };
