import express from "express";

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "Demo backend running on Vercel" });
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (email && password) {
    return res.json({
      success: true,
      token: "demo-token",
      user: { email }
    });
  }

  res.status(400).json({ success: false, message: "Invalid data" });
});

app.get("/api/notes", (req, res) => {
  res.json([
    { id: 1, title: "Demo Note", content: "Backend deployed on Vercel" }
  ]);
});

export default app;
