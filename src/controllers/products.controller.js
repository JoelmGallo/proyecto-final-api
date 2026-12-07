import * as productsService from "../services/products.service.js";

// Obtener todos los productos
export const getAllProducts = async (req, res, next) => {
    try {
        const products = await productsService.getAllProducts();

        res.status(200).json(products);

    } catch (error) {
        next(error);
    }
};

// Obtener un producto por ID
export const getProductById = async (req, res, next) => {
    try {
        const product = await productsService.getProductById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        res.status(200).json(product);

    } catch (error) {
        next(error);
    }
};

// Crear un producto
export const createProduct = async (req, res, next) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: "Los datos del producto son obligatorios"
            });
        }

        const product = await productsService.createProduct(req.body);

        res.status(201).json(product);

    } catch (error) {
        next(error);
    }
};

// Actualizar un producto
export const updateProduct = async (req, res, next) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: "Debe proporcionar datos para actualizar"
            });
        }

        const product = await productsService.updateProduct(
            req.params.id,
            req.body
        );

        if (!product) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        res.status(200).json(product);

    } catch (error) {
        next(error);
    }
};

// Eliminar un producto
export const deleteProduct = async (req, res, next) => {
    try {
        const product = await productsService.deleteProduct(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        res.status(200).json({
            message: "Producto eliminado correctamente",
            product
        });

    } catch (error) {
        next(error);
    }
};