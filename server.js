const express = require('express');
const db = require('./db');
const XLSX = require('xlsx');

const app = express();

app.use(express.json());
app.use(express.static('public'));


// Guardar remito
  app.post('/guardar', (req, res) => {
  console.log('BODY RECIBIDO:', req.body);

  const { remito, dni } = req.body;

  if (!/^\d{12}$/.test(remito)) {
    return res.status(400).json({ error: 'El remito debe tener 12 números' });
  }

  if (!/^\d{7,8}$/.test(dni)) {
    return res.status(400).json({ error: 'DNI inválido' });
  }

const now = new Date();
const fecha = now.toISOString().slice(0, 10); // YYYY-MM-DD
const hora = now.toTimeString().slice(0, 8); // HH:MM:SS



  db.run(
    'INSERT INTO remitos (remito, dni, fecha, hora) VALUES (?, ?, ?, ?)',
  [remito, dni, fecha, hora],
    function (err) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Error al guardar' });
      }
      res.json({ mensaje: 'Remito guardado correctamente' });
    }
  );
});


// Exportar Excel
app.get('/exportar', (req, res) => {
  const { desde, hasta } = req.query;

  db.all(
    'SELECT * FROM remitos WHERE date(fecha) BETWEEN ? AND ?',
    [desde, hasta],
    (err, rows) => {
      if (err) {
        return res.status(500).send('Error al exportar');
      }

      const wb = XLSX.utils.book_new();
      const ws = XLSX.utils.json_to_sheet(rows);
      XLSX.utils.book_append_sheet(wb, ws, 'Remitos');

      const file = 'it-mendoza-remitos.xlsx';
      XLSX.writeFile(wb, file);
      res.download(file);
    }
  );
});

app.listen(3000, () => {
  console.log('Sistema IT-MENDOZA funcionando en http://localhost:3000');
});
