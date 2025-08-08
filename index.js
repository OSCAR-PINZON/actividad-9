import express from 'express';
import pool from './db.js';
import cors from 'cors';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// LOGIN (correo y clave = teléfono)
app.post('/api/login', async (req, res) => {
  const { correo, clave } = req.body;
  try {
    const query = 'SELECT * FROM cliente WHERE correo = $1 AND telefono = $2';
    const { rows } = await pool.query(query, [correo, clave]);

    if (rows.length > 0) {
      // Login exitoso
      res.json({ success: true, user: rows[0] });
    } else {
      res.json({ success: false, message: 'Correo o clave incorrectos' });
    }
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ success: false, message: 'Error del servidor' });
  }
});

// Obtener lista de usuarios
app.get('/api/usuarios', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT id_cliente, nombres, correo FROM cliente ORDER BY id_cliente');
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Crear usuario nuevo
app.post('/api/usuarios', async (req, res) => {
  const { nombres, correo, telefono, sexo, direccion, estado_civil, numero_factura } = req.body;
  try {
    const insertQuery = `
      INSERT INTO cliente (nombres, correo, telefono, sexo, direccion, estado_civil, numero_factura)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id_cliente
    `;
    const { rows } = await pool.query(insertQuery, [nombres, correo, telefono, sexo, direccion, estado_civil, numero_factura]);
    res.json({ success: true, id_cliente: rows[0].id_cliente });
  } catch (error) {
    console.error('Error al crear usuario:', error);
    res.status(500).json({ success: false, message: 'Error del servidor' });
  }
});

// Actualizar usuario
app.put('/api/usuarios/:id', async (req, res) => {
  const id = req.params.id;
  const { nombres, correo, telefono, sexo, direccion, estado_civil, numero_factura } = req.body;
  try {
    const updateQuery = `
      UPDATE cliente SET nombres=$1, correo=$2, telefono=$3, sexo=$4, direccion=$5, estado_civil=$6, numero_factura=$7
      WHERE id_cliente=$8
    `;
    await pool.query(updateQuery, [nombres, correo, telefono, sexo, direccion, estado_civil, numero_factura, id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    res.status(500).json({ success: false, message: 'Error del servidor' });
  }
});

// Eliminar usuario
app.delete('/api/usuarios/:id', async (req, res) => {
  const id = req.params.id;
  try {
    await pool.query('DELETE FROM cliente WHERE id_cliente = $1', [id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    res.status(500).json({ success: false, message: 'Error del servidor' });
  }
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
