const express = require("express");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Konfigurasi transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "emailkamu@gmail.com", // ganti dengan email kamu
    pass: "password-aplikasi",   // gunakan App Password, bukan password Gmail biasa
  },
});

// Endpoint untuk form Contact
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "Semua kolom harus diisi" });
    }

    const mailOptions = {
      from: `"${name}" <${email}>`,
      to: "emailkamu@gmail.com", // email tujuan (punya kamu)
      subject: `Pesan dari Portfolio - ${name}`,
      text: `
Nama: ${name}
Email: ${email}
Pesan:
${message}
      `,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: "Pesan berhasil dikirim!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Gagal mengirim pesan." });
  }
});

app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));