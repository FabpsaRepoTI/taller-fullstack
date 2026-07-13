import jwt from "jsonwebtoken";
import { obtenerUsuarioPorLogin } from "../services/auth.service.js";

export const login = async (req, res) => {
  try {
    const { login, password } = req.body;

    // Validaciones básicas
    if (!login || !password) {
      return res.status(400).json({
        ok: false,
        mensaje: "Usuario y contraseña son obligatorios",
      });
    }

    const usuario = await obtenerUsuarioPorLogin(login);

    if (!usuario) {
      return res.status(404).json({
        ok: false,
        mensaje: "Usuario no encontrado",
      });
    }

    if (usuario.pswd !== password) {
      return res.status(401).json({
        ok: false,
        mensaje: "Contraseña incorrecta",
      });
    }

    if (usuario.active !== "Y") {
      return res.status(403).json({
        ok: false,
        mensaje: "Usuario inactivo",
      });
    }

    const token = jwt.sign(
      {
        login: usuario.login,
        role: usuario.role,
        sitio: usuario.sitio,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "8h",
      },
    );

    delete usuario.pswd;

    res.json({
      ok: true,
      usuario,
      token,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      ok: false,
      mensaje: "Error interno",
    });
  }
};



//cliente sin cotizacion tolv1a-224