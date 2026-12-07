import jwt from "jsonwebtoken";

// Verificar que el usuario esté autenticado
export const authenticateToken = (req, res, next) => {

    const authHeader = req.headers.authorization;

    // Comprobar que exista el encabezado Authorization
    if (!authHeader) {
        return res.status(401).json({
            message: "No se proporcionó un token de autenticación"
        });
    }

    // Comprobar el formato Bearer
    const [scheme, token] = authHeader.split(" ");

    if (scheme !== "Bearer" || !token) {
        return res.status(401).json({
            message: "Formato de autenticación inválido"
        });
    }

    try {
        // Verificar el token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Guardamos los datos del usuario en la petición
        req.user = decoded;

        // Continuamos con la siguiente función
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Token inválido o expirado"
        });
    }
};

// Verificar que el usuario tenga permisos de administrador
export const authorizeAdmin = (req, res, next) => {

    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "No tenés permisos para realizar esta operación"
        });
    }

    next();
};