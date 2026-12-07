// Importamos el modelo de productos
import * as productsModel from "../models/products.model.js";

// Obtener todos los productos
export const getAllProducts = async () => {
    return await productsModel.getAll();
};

// Obtener un producto por ID
export const getProductById = async (id) => {
    return await productsModel.getById(id);
};

// Crear un producto
export const createProduct = async (data) => {
    return await productsModel.create(data);
};

// Actualizar un producto
export const updateProduct = async (id, data) => {
    return await productsModel.update(id, data);
};

// Eliminar un producto
export const deleteProduct = async (id) => {
    return await productsModel.remove(id);
};