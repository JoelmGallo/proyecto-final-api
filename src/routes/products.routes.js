import { Router } from "express";

import {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from "../controllers/products.controller.js";

import {
    authenticateToken,
    authorizeAdmin
} from "../middlewares/auth.middleware.js";

const router = Router();

// Proteger todas las rutas de productos
router.use(authenticateToken);
router.use(authorizeAdmin);

// Obtener todos los productos
router.get("/", getAllProducts);

// Obtener producto por ID
router.get("/:id", getProductById);

// Crear producto
router.post("/create", createProduct);

// Actualizar producto
router.put("/:id", updateProduct);

// Eliminar producto
router.delete("/:id", deleteProduct);

export default router;