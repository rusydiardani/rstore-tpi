import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const REQUESTS_FILE = path.join(DATA_DIR, "requests.json");
const TRADE_INS_FILE = path.join(DATA_DIR, "trade_ins.json");
const TESTIMONIALS_FILE = path.join(DATA_DIR, "testimonials.json");

// Ensure data directory and files exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}

const initializeFile = (filePath: string, initialData: any) => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(initialData, null, 2));
  }
};

initializeFile(PRODUCTS_FILE, []);
initializeFile(REQUESTS_FILE, []);
initializeFile(TRADE_INS_FILE, []);
initializeFile(TESTIMONIALS_FILE, [
  {
    id: "1",
    name: "Andi Saputra",
    text: "Laptopnya mulus banget, sesuai deskripsi. Admin ramah dan fast respon!",
    rating: 5,
    date: "2026-04-15"
  },
  {
    id: "2",
    name: "Siti Aminah",
    text: "Beli iPhone disini terpercaya, baterai health masih sehat. Pengiriman aman ke Jakarta.",
    rating: 5,
    date: "2026-04-20"
  },
  {
    id: "3",
    name: "Budi Santoso",
    text: "Trade in kamera lama lancar. Harganya fair banget. Mantap Rstore!",
    rating: 5,
    date: "2026-05-01"
  }
]);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/products", (req, res) => {
    const data = JSON.parse(fs.readFileSync(PRODUCTS_FILE, "utf-8"));
    res.json(data);
  });

  app.post("/api/products", (req, res) => {
    const products = JSON.parse(fs.readFileSync(PRODUCTS_FILE, "utf-8"));
    const newProduct = { ...req.body, id: Date.now().toString() };
    products.push(newProduct);
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
    res.json(newProduct);
  });

  app.delete("/api/products/:id", (req, res) => {
    let products = JSON.parse(fs.readFileSync(PRODUCTS_FILE, "utf-8"));
    products = products.filter((p: any) => p.id !== req.params.id);
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
    res.json({ success: true });
  });

  app.get("/api/requests", (req, res) => {
    const data = JSON.parse(fs.readFileSync(REQUESTS_FILE, "utf-8"));
    res.json(data);
  });

  app.post("/api/requests", (req, res) => {
    const requests = JSON.parse(fs.readFileSync(REQUESTS_FILE, "utf-8"));
    const newRequest = { ...req.body, id: Date.now().toString(), createdAt: new Date().toISOString() };
    requests.push(newRequest);
    fs.writeFileSync(REQUESTS_FILE, JSON.stringify(requests, null, 2));
    res.json(newRequest);
  });

  app.get("/api/trade-ins", (req, res) => {
    const data = JSON.parse(fs.readFileSync(TRADE_INS_FILE, "utf-8"));
    res.json(data);
  });

  app.post("/api/trade-ins", (req, res) => {
    const tradeIns = JSON.parse(fs.readFileSync(TRADE_INS_FILE, "utf-8"));
    const newTradeIn = { ...req.body, id: Date.now().toString(), createdAt: new Date().toISOString() };
    tradeIns.push(newTradeIn);
    fs.writeFileSync(TRADE_INS_FILE, JSON.stringify(tradeIns, null, 2));
    res.json(newTradeIn);
  });

  app.get("/api/testimonials", (req, res) => {
    const data = JSON.parse(fs.readFileSync(TESTIMONIALS_FILE, "utf-8"));
    res.json(data);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
