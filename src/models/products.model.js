// Importamos la conexión con Firestore
import db from "../config/firebase.js";

// Seleccionamos la colección products
const productsCollection = db.collection("products");

// Obtener todos los productos
export const getAll = async () => {
    const snapshot = await productsCollection.get();

    return snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
    }));
};

// Obtener un producto por ID
export const getById = async (id) => {
    const doc = await productsCollection.doc(id).get();

    if (!doc.exists) {
        return null;
    }

    return {
        ...doc.data(),
        id: doc.id
    };
};

// Crear un producto
export const create = async (data) => {
    const docRef = await productsCollection.add(data);

    return {
        ...data,
        id: docRef.id
    };
};

// Actualizar un producto
export const update = async (id, data) => {
    const docRef = productsCollection.doc(id);

    const doc = await docRef.get();

    if (!doc.exists) {
        return null;
    }

    await docRef.update(data);

    const updatedDoc = await docRef.get();

    return {
        ...updatedDoc.data(),
        id: updatedDoc.id
    };
};

// Eliminar un producto
export const remove = async (id) => {
    const docRef = productsCollection.doc(id);

    const doc = await docRef.get();

    if (!doc.exists) {
        return null;
    }

    const deletedProduct = {
        ...doc.data(),
        id: doc.id
    };

    await docRef.delete();

    return deletedProduct;
};