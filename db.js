import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  user: 'tu_usuario',           // Cambia por tu usuario PostgreSQL
  host: 'localhost',            // o la IP del servidor
  database: 'empresaventasdbe', // tu base de datos
  password: 'tu_contraseña',    // tu contraseña
  port: 5432,
});

export default pool;
