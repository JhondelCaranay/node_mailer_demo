import "dotenv/config";

const config = {
  NODEMAILER_GMAIL: process.env.NODEMAILER_GMAIL,
  NODEMAILER_PASSWORD: process.env.NODEMAILER_PASSWORD,
};

export default config;
