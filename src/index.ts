import express from "express";
import productRoutes from "./routes/product.routes";
import quoteRoutes from "./routes/quote.routes";

const app = express();
const PORT = 3000;

// ─── Middleware ───────────────────────────────────────────────
app.use(express.json()); // Permite leer JSON en el body de las peticiones

// ─── Rutas ───────────────────────────────────────────────────
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/quotes", quoteRoutes);

// ─── Ruta raíz (health check) ─────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    message: "API de Cotizaciones Supermicro - Funcionando correctamente",
    version: "1.0.0",
    endpoints: {
      products: "/api/v1/products",
      quotes: "/api/v1/quotes"
    }
  });
});

// ─── Ruta no encontrada (404 genérico) ────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Ruta no encontrada" });
});

// ─── Iniciar servidor ─────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅  Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📦  Productos: http://localhost:${PORT}/api/v1/products`);
  console.log(`📋  Cotizaciones: http://localhost:${PORT}/api/v1/quotes\n`);
});

export default app;
