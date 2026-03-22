const express = require("express");
const app = express();

// ── Config ─────────────────────────────────────────────────────────────────
const UPI_ID = "ravichandrasarees@fam"; // ← Replace with your UPI ID
const PAYEE_NAME = "UPSC Wala"; // ← Your display name

// ── Middleware ──────────────────────────────────────────────────────────────
app.set("view engine", "ejs");
app.set("views", "./views");
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ──────────────────────────────────────────────────────────────────

// Home page
app.get("/", (req, res) => {
  res.render("index");
});

// API: return UPI details so the frontend can build the link
app.get("/api/upi-details", (req, res) => {
  res.json({ upiId: UPI_ID, payeeName: PAYEE_NAME });
});

// ── Start ───────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
