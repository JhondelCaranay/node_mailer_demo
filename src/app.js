import express from "express";
import { sendMail } from "./mailer.js";

const app = express();

app.use(express.json());

app.post("/send-email", async (req, res) => {
  const { emailTo, subject, content } = req.body;

  if (!emailTo || !subject || !content) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const success = await sendMail({
    emailTo,
    subject,
    content,
  });

  if (!success) {
    return res.status(500).json({ message: "Failed to send email" });
  }

  res.json({ message: "Email sent successfully" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
