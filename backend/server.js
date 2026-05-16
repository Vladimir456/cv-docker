const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'database',
  user: process.env.DB_USER || 'cvuser',
  password: process.env.DB_PASSWORD || 'cvpassword',
  database: process.env.DB_NAME || 'cvdb',
  charset: 'utf8mb4',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

app.get('/', (req, res) => {
  res.json({ mensaje: 'Backend CV funcionando' });
});

app.get('/cv', (req, res) => {
  const queryPersona = 'SELECT * FROM persona WHERE id = 1';
  const queryFormacion = 'SELECT * FROM formacion WHERE persona_id = 1';

  pool.query(queryPersona, (err, persona) => {
    if (err) return res.status(500).json({ error: err.message });

    pool.query(queryFormacion, (err2, formacion) => {
      if (err2) return res.status(500).json({ error: err2.message });

      res.json({
        persona: persona[0],
        formacion: formacion
      });
    });
  });
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend corriendo en puerto ${PORT}`);
});