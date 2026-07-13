import fs from "fs";

const content = `import { Router } from "express";
import { login } from "../controllers/auth.controller.js";
import { verificarToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/login", login);

router.get("/perfil", verificarToken, (req, res) => {
  res.json({
    ok: true,
    mensaje: "Ruta protegida alcanzada",
    usuario: req.usuario,
  });
});

export default router;
`;

fs.writeFileSync("./src/routes/auth.routes.js", content);
console.log("✅ Archivo escrito correctamente");
