const errorHandler = (err, req, res, next) => {
  console.error("ERROR:", err.message);

  res.status(500).json({
    mensaje: "Ocurrió un error interno del servidor.",
  });
};

export default errorHandler;
