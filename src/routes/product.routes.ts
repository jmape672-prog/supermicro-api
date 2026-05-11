import { Router } from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct
} from "../controllers/product.controller";

const router = Router();

// GET    /api/v1/products          → Listar todos los productos
// GET    /api/v1/products/:id      → Obtener producto por ID
// POST   /api/v1/products          → Crear nuevo producto
// DELETE /api/v1/products/:id      → Eliminar producto

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/", createProduct);
router.delete("/:id", deleteProduct);

export default router;
