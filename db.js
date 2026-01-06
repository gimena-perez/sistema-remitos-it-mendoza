const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database.db', (err) => {
  if (err) {
    console.error('Error al conectar la base de datos', err);
  } else {
    console.log('Base de datos conectada');
  }
});

db.run(`
  CREATE TABLE IF NOT EXISTS remitos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    remito TEXT NOT NULL,
    dni TEXT NOT NULL,
    fecha TEXT NOT NULL
  )
`);

module.exports = db;
