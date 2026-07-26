import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

// Support both ESM and CJS environments cleanly
const getDirname = () => {
  try {
    return path.dirname(fileURLToPath(import.meta.url));
  } catch {
    return __dirname;
  }
};

const currentDir = getDirname();
const app = express();
const PORT = 3000;

app.use(express.json());

// Store contact messages in memory for showcase
const contactMessages: any[] = [];

app.post("/api/contact", (req, res) => {
  const { name, email, subject, message, budget } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: "Nama, email, dan pesan wajib diisi." });
  }

  const newMessage = {
    id: Date.now().toString(),
    name,
    email,
    subject: subject || "Pertanyaan Umum",
    message,
    budget: budget || "Diskusi awal",
    createdAt: new Date().toISOString(),
  };

  contactMessages.push(newMessage);
  return res.json({ success: true, message: "Pesan berhasil terkirim!", data: newMessage });
});

app.get("/api/contact", (req, res) => {
  return res.json({ messages: contactMessages });
});

// Vite Middleware & Static Serving Setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Portofolio Server berjalan di http://localhost:${PORT}`);
  });
}

startServer();
