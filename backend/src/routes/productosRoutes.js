// src/routes/productosRoutes.js
// El router solo mapea URLs a funciones del controlador.
// No contiene lógica — solo conexiones.

import { Router } from "express";
import {
  obtenerProductos,
  agregarProducto,
  eliminarProducto,
} from "../controllers/productosController.js";

const router = Router();

router.get("/", obtenerProductos);
router.post("/", agregarProducto);
router.delete("/:id", eliminarProducto);

export default router;
