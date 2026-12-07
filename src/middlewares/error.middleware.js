export const errorHandler = (err, req, res, next) => {

    // Si ya se envió una respuesta, delegamos el error
    if (res.headersSent) {
        return next(err);
    }

    // Mostramos el error en la consola del servidor
    console.error("Error:", err);

    // Detectamos errores de formato JSON
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "El JSON enviado no tiene un formato válido"
        });
    }

    // Obtenemos el código de estado del error
    const statusCode = err.statusCode || err.status;

    // Si el código no es válido, utilizamos 500
    const validStatus =
        Number.isInteger(statusCode) &&
        statusCode >= 400 &&
        statusCode <= 599
            ? statusCode
            : 500;

    // Evitamos mostrar detalles internos del servidor
    const message = validStatus >= 500
        ? "Error interno del servidor"
        : err.message || "Error en la solicitud";

    res.status(validStatus).json({
        message
    });
};