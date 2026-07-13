const logger = (req, res, next) => {
  const fecha = new Date().toLocaleTimeString();
  console.log(`[${fecha}] ${req.method} ${req.url}`);
  next();
};

export default logger;
