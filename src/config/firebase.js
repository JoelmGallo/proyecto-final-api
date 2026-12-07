// Cargamos las variables de entorno
import "dotenv/config";

import {
    initializeApp,
    cert,
    getApps
} from "firebase-admin/app";

import { getFirestore } from "firebase-admin/firestore";

// Obtenemos las credenciales desde .env
const encodedCredentials =
    process.env.FIREBASE_SERVICE_ACCOUNT_BASE64;

if (!encodedCredentials) {
    throw new Error("Faltan las credenciales de Firebase");
}

// Decodificamos las credenciales
const serviceAccount = JSON.parse(
    Buffer.from(encodedCredentials, "base64").toString("utf8")
);

// Inicializamos Firebase
const firebaseApp = getApps().length
    ? getApps()[0]
    : initializeApp({
        credential: cert(serviceAccount)
    });

// Obtenemos Firestore
const db = getFirestore(firebaseApp);

// Exportamos la conexión
export default db;