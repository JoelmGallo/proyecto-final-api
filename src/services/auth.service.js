import jwt from "jsonwebtoken";

export const loginUser = async ({ username, password }) => {

    // Obtenemos el secreto para firmar los tokens
    const secret = process.env.JWT_SECRET;

    // Definimos los usuarios disponibles
    const users = [
        {
            username: process.env.ADMIN_USERNAME,
            password: process.env.ADMIN_PASSWORD,
            role: "admin"
        },
        {
            username: process.env.USER_USERNAME,
            password: process.env.USER_PASSWORD,
            role: "user"
        }
    ];

    // Comprobamos que las variables estén configuradas
    if (!secret || users.some(user => !user.username || !user.password)) {
        throw new Error("Faltan variables de autenticación en .env");
    }

    // Buscamos al usuario y verificamos su contraseña
    const user = users.find(
        account =>
            account.username === username &&
            account.password === password
    );

    // Si las credenciales no coinciden
    if (!user) {
        return null;
    }

    // Generamos el token JWT
    const token = jwt.sign(
        {
            role: user.role
        },
        secret,
        {
            subject: user.username,
            expiresIn: "1h"
        }
    );

    return token;
};