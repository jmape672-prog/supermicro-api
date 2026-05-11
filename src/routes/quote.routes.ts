import { Router } from "express";
import {
  getAllQuotes,
  getQuoteById,
  createQuote,
  updateQuoteStatus,
  deleteQuote
} from "../controllers/quote.controller";

const router = Router();

// GET    /api/v1/quotes            → Listar todas las cotizaciones
// GET    /api/v1/quotes/:id        → Obtener cotización por ID
// POST   /api/v1/quotes            → Crear nueva cotización
// PATCH  /api/v1/quotes/:id/status → Actualizar estado de cotización
// DELETE /api/v1/quotes/:id        → Eliminar cotización

router.get("/", getAllQuotes);
router.get("/:id", getQuoteById);
router.post("/", createQuote);
router.patch("/:id/status", updateQuoteStatus);
router.delete("/:id", deleteQuote);

export default router;
