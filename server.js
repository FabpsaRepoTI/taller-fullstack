import express from "express";
import dotenv from "dotenv";
import logger from "./src/middlewares/logger.js";
import productosRouter from "./src/routes/productosRoutes.js";
import errorHandler from "./src/middlewares/errorHandler.js";
import { testConexion } from "./src/config/database.js";
import authRouter from "./src/routes/auth.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middlewares ───────────────────────────────────────
// Este middleware de Express convierte el body JSON de las
// peticiones en un objeto JavaScript accesible desde req.body
app.use(express.json());

// Nuestro middleware personalizado de logging
//app.use(logger);

app.get("/", (req, res) => {
  res.json({ mensaje: "servidor funcionando" });
});

//app.use("/api/auth", authRouter);

app.use("/api/auth", authRouter);
console.log("✅ authRouter registrado"); // ← agrega esto
console.log("por finnnnnnnnnnnnnnnnn se guardo este perro mensaje carajo"); // ← agrega esto

//Rutas
app.use("/api/productos", productosRouter);

//
app.use(errorHandler);

testConexion();

app.listen(PORT, () => {
  console.log(`servidor corriendo en http://localhost: ${PORT}`);
});

/*
1
database.js
     |
     ▼
2
auth.service.js
     |
     ▼
3
auth.controller.js
     |
     ▼
4
auth.routes.js
     |
     ▼
5
server.js

*/
