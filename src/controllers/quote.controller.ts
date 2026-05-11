import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { quotes, products } from "../data/store";
import { CreateQuoteDTO, UpdateQuoteStatusDTO } from "../models";

// ============================================================
// GET /api/v1/quotes — Obtener todas las cotizaciones
// ============================================================
export const getAllQuotes = (req: Request, res: Response): void => {
  const { status } = req.query;

  if (status) {
    const filtered = quotes.filter((q) => q.status === status);
    res.status(200).json({ success: true, count: filtered.length, data: filtered });
    return;
  }

  res.status(200).json({ success: true, count: quotes.length, data: quotes });
};

// ============================================================
// GET /api/v1/quotes/:id — Obtener una cotización por ID
// ============================================================
export const getQuoteById = (req: Request, res: Response): void => {
  const { id } = req.params;
  const quote = quotes.find((q) => q.id === id);

  if (!quote) {
    res.status(404).json({ success: false, message: `Cotización con id '${id}' no encontrada` });
    return;
  }

  res.status(200).json({ success: true, data: quote });
};

// ============================================================
// POST /api/v1/quotes — Crear una nueva cotización
// ============================================================
export const createQuote = (req: Request, res: Response): void => {
  const body: CreateQuoteDTO = req.body;

  // Validaciones básicas
  if (!body.clientName || !body.clientEmail || !body.clientCompany || !body.items || body.items.length === 0) {
    res.status(400).json({
      success: false,
      message: "Faltan campos requeridos: clientName, clientEmail, clientCompany, items (al menos 1)"
    });
    return;
  }

  // Validar email simple
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(body.clientEmail)) {
    res.status(400).json({ success: false, message: "El formato del email es inválido" });
    return;
  }

  // Construir los items con precios reales desde el store
  let totalUSD = 0;
  const resolvedItems = [];

  for (const item of body.items) {
    const product = products.find((p) => p.id === item.productId);

    if (!product) {
      res.status(400).json({
        success: false,
        message: `Producto con id '${item.productId}' no existe`
      });
      return;
    }

    if (item.quantity <= 0) {
      res.status(400).json({ success: false, message: "La cantidad debe ser mayor a 0" });
      return;
    }

    if (product.stock < item.quantity) {
      res.status(400).json({
        success: false,
        message: `Stock insuficiente para '${product.name}'. Disponible: ${product.stock}`
      });
      return;
    }

    const subtotal = product.priceUSD * item.quantity;
    totalUSD += subtotal;

    resolvedItems.push({
      productId: product.id,
      productName: product.name,
      quantity: item.quantity,
      unitPriceUSD: product.priceUSD,
      subtotalUSD: subtotal
    });
  }

  const now = new Date().toISOString();
  const newQuote = {
    id: uuidv4(),
    clientName: body.clientName,
    clientEmail: body.clientEmail,
    clientCompany: body.clientCompany,
    items: resolvedItems,
    totalUSD,
    status: "pending" as const,
    createdAt: now,
    updatedAt: now
  };

  quotes.push(newQuote);

  res.status(201).json({ success: true, data: newQuote });
};

// ============================================================
// PATCH /api/v1/quotes/:id/status — Cambiar estado de cotización
// ============================================================
export const updateQuoteStatus = (req: Request, res: Response): void => {
  const { id } = req.params;
  const body: UpdateQuoteStatusDTO = req.body;

  const quote = quotes.find((q) => q.id === id);

  if (!quote) {
    res.status(404).json({ success: false, message: `Cotización con id '${id}' no encontrada` });
    return;
  }

  const validStatuses = ["pending", "approved", "rejected", "sent"];
  if (!body.status || !validStatuses.includes(body.status)) {
    res.status(400).json({
      success: false,
      message: `Estado inválido. Valores permitidos: ${validStatuses.join(", ")}`
    });
    return;
  }

  quote.status = body.status;
  quote.updatedAt = new Date().toISOString();

  res.status(200).json({ success: true, data: quote });
};

// ============================================================
// DELETE /api/v1/quotes/:id — Eliminar una cotización
// ============================================================
export const deleteQuote = (req: Request, res: Response): void => {
  const { id } = req.params;
  const index = quotes.findIndex((q) => q.id === id);

  if (index === -1) {
    res.status(404).json({ success: false, message: `Cotización con id '${id}' no encontrada` });
    return;
  }

  quotes.splice(index, 1);
  res.status(200).json({ success: true, message: "Cotización eliminada correctamente" });
};
