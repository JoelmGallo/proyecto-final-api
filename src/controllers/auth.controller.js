import { loginUser } from "../services/auth.service.js";

export const login = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: "Usuario y contraseña son obligatorios"
            });
        }

        const token = await loginUser({ username, password });

        if (!token) {
            return res.status(401).json({
                message: "Credenciales inválidas"
            });
        }

        res.status(200).json({
            token_type: "Bearer",
            token
        });

    } catch (error) {
        next(error);
    }
};