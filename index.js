// Importamos las dependencias
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import productsRoutes from "./src/routes/products.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
import db from "./src/config/firebase.js";
import { errorHandler } from "./src/middlewares/error.middleware.js";

// Cargamos las variables de entorno
dotenv.config();

// Creamos la aplicación de Express
const app = express();

// Obtenemos el puerto desde el archivo .env
const PORT = process.env.PORT || 3000;

// Comprobar conexión con Firestore
const testFirebaseConnection = async () => {
    try {
        await db.collection("products").limit(1).get();

        console.log("Conexión con Firestore establecida correctamente");

    } catch (error) {
        console.error("Error al conectar con Firestore:", error.message);
    }
};

testFirebaseConnection();

// Middlewares globales
app.use(cors());
app.use(bodyParser.json());
// Rutas de la aplicación
app.use("/api/products", productsRoutes);
app.use("/auth", authRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
    res.status(200).json({
        message: "API funcionando correctamente"
    });
});

// Middleware para rutas inexistentes (404)
app.use((req, res) => {
    res.status(404).json({
        error: "Ruta no encontrada"
    });
});
// Middleware global de manejo de errores
app.use(errorHandler);

// Iniciamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});