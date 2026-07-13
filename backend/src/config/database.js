import dotenv from "dotenv";
import sql from "mssql";

dotenv.config();

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  port: Number(process.env.DB_PORT),

  options: {
    encrypt: true,
    trustServerCertificate: false,
  },
};

const testConexion = async () => {
  try {
    const pool = await sql.connect(config);
    const resultado = await pool.request().query("SELECT GETDATE() AS fecha");
    console.log("✅ Conectado correctamente a SQL Server");
    console.log(resultado.recordset);
  } catch (error) {
    console.log("Error de conexión");
    console.log(error);
  }
};

export { sql, config, testConexion };

/*
  Paso 1. Configuración de base de datos

Primero creamos la conexión.

📁 config/database.js

Paso 2. Service

Después creamos el servicio.

📁 services/auth.service.js

¿Por qué segundo?

Porque aquí definimos:

"¿Qué información necesito obtener de la base de datos?"

Ejemplo:

obtenerUsuarioPorLogin(login)

Paso 3. Controller

Después creamos el controlador.

📁 controllers/auth.controller.js

Este recibe la petición.

Aquí aparece:

req.body

Ejemplo:

Llega:

{
 "login":"ABONILLA",
 "password":"12345"
}

El Controller dice:

"Necesito buscar este usuario"

y llama:

obtenerUsuarioPorLogin(login)

Entonces:

Controller

Recibo petición
       |
       |
       ▼
Llamo al Service

El Controller sabe:

✅ Express
✅ Request
✅ Response

Pero NO sabe:

❌ SQL

Paso 4. Route

Después hacemos la ruta.

📁 routes/auth.routes.js

Aquí solamente decimos:

"Cuando alguien llame esta dirección, ejecuta este Controller"

Ejemplo:

router.post("/login", login);

Significa:

POST

/api/auth/login

ejecuta:

auth.controller.login()

La ruta NO hace lógica.

Solo conecta caminos.




*/
