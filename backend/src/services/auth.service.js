import { sql, config } from "../config/database.js";

const obtenerUsuarioPorLogin = async (login) => {
  const pool = await sql.connect(config);

  const resultado = await pool.request().input("login", sql.VarChar, login)
    .query(`
            SELECT
                login,
                pswd,
                name,
                email,
                role,
                active,
                sitio,
                area
            FROM sec_users
            WHERE login = @login
        `);
  //cuando hacemos un select sql devuleve un arreglo aunque exista un solo usuario me devolcvera:
  /*[
   {
      login:"ABONILLA",
      name:"Alejandro"
   }
] */
  return resultado.recordset[0];
};

export { obtenerUsuarioPorLogin };
