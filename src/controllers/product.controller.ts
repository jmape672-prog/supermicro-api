import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { products } from "../data/store";
import { CreateProductDTO } from "../models";

// ============================================================
// GET /api/v1/products — Obtener todos los productos
// ============================================================
export const getAllProducts = (req: Request, res: Response): void => {
  const { category } = req.query;

  // Filtro opcional por categoría
  if (category) {
    const filtered = products.filter((p) => p.category === category);
    res.status(200).json({
      success: true,
      count: filtered.length,
      data: filtered
    });
    return;
  }

  res.status(200).json({
    success: true,
    count: products.length,
    data: products
  });
};

// ============================================================
// GET /api/v1/products/:id — Obtener un producto por ID
// ============================================================
export const getProductById = (req: Request, res: Response): void => {
  const { id } = req.params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    res.status(404).json({ success: false, message: `Producto con id '${id}' no encontrado` });
    return;
  }

  res.status(200).json({ success: true, data: product });
};

// ============================================================
// POST /api/v1/products — Crear un nuevo producto
// ============================================================
export const createProduct = (req: Request, res: Response): void => {
  const body: CreateProductDTO = req.body;

  // Validaciones básicas
  if (!body.name || !body.model || !body.category || !body.priceUSD || !body.specs || body.stock === undefined) {
    res.status(400).json({
      success: false,
      message: "Faltan campos requeridos: name, model, category, priceUSD, specs, stock"
    });
    return;
  }

  const validCategories = ["rack", "tower", "blade", "storage"];
  if (!validCategories.includes(body.category)) {
    res.status(400).json({
      success: false,
      message: `Categoría inválida. Valores permitidos: ${validCategories.join(", ")}`
    });
    return;
  }

  if (body.priceUSD <= 0) {
    res.status(400).json({ success: false, message: "El precio debe ser mayor a 0" });
    return;
  }

  const newProduct = {
    id: uuidv4(),
    ...body,
    createdAt: new Date().toISOString()
  };

  products.push(newProduct);

  res.status(201).json({ success: true, data: newProduct });
};

// ============================================================
// DELETE /api/v1/products/:id — Eliminar un producto
// ============================================================
export const deleteProduct = (req: Request, res: Response): void => {
  const { id } = req.params;
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    res.status(404).json({ success: false, message: `Producto con id '${id}' no encontrado` });
    return;
  }

  products.splice(index, 1);
  res.status(200).json({ success: true, message: "Producto eliminado correctamente" });
};
