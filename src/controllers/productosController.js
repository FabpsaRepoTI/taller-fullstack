// src/controllers/productosController.js
// Aquí vive la lógica de cada operación sobre productos.
// El controlador no sabe nada de URLs — solo recibe req y res.

import { productos } from "../data/productos.js";

// GET /api/productos — devuelve todos los productos
export const obtenerProductos = (req, res) => {
  res.json(productos);
};

/*export const obtenerProductos = (req, res, next) => {
  try {
    let productos = null;

    productos.map();
  } catch (error) {
    next(error);
  }
};*/

// POST /api/productos — agrega un nuevo producto
export const agregarProducto = (req, res) => {
  //desestructuramos el objeto sin desestructura quedaria asi:
  //const nombre = req.body.nombre;
  //const precio = req.body.precio;
  const { nombre, precio } = req.body;

  const nuevoProducto = {
    id: productos.length + 1,
    nombre,
    precio,
  };

  productos.push(nuevoProducto);
  res.status(201).json(nuevoProducto);
};

// DELETE /api/productos/:id — elimina un producto por id
export const eliminarProducto = (req, res) => {
  const id = Number(req.params.id);
  const index = productos.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  productos.splice(index, 1);
  res.json({ mensaje: "Producto eliminado" });
};
