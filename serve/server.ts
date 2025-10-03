import express from 'express';
import cors from 'cors';
import mysql from 'mysql2';

const app = express();
app.use(cors());
app.use(express.json());

// Configura la conexión en el MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'admin',
  database: 'paginaweb'
});

// registra usuario cuando se envía el formulario
app.post('/api/registro', (req, res) => {
  const { name, email, password, rol, imagen } = req.body;
  db.query(
    'INSERT INTO usuarios (nombre, email, password, rol, imagen) VALUES (?, ?, ?, ?, ?)',
    [name, email, password, rol || 'usuario', imagen || null],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    }
  );
});

// Ruta para login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  db.query(
    'SELECT * FROM usuarios WHERE email = ? AND password = ?',
    [email, password],
    (err, results: mysql.RowDataPacket[]) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.length > 0) {
        res.json({ success: true });
      } else {
        res.json({ success: false, error: 'Usuario o contraseña incorrectos' });
      }
    }
  );
});

app.get('/api/usuarios', (req, res) => {
  db.query('SELECT id, nombre, email, rol FROM usuarios', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.put('/api/usuarios/:id', (req, res) => {
  const { name, email, rol } = req.body;
  db.query(
    'UPDATE usuarios SET nombre = ?, email = ?, rol = ? WHERE id = ?',
    [name, email, rol, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    }
  );
});

app.delete('/api/usuarios/:id', (req, res) => {
  db.query(
    'DELETE FROM usuarios WHERE id = ?',
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    }
  );
});

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});