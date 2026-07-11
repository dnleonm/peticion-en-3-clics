const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const rutaDB = path.join(__dirname, "..", "peticion-en-3-clics.db");

const db = new sqlite3.Database(rutaDB, (error) => {

  if (error) {
    console.error("Error al conectar con SQLite:", error.message);
    return;
  }

  console.log("Base de datos SQLite conectada correctamente.");

  db.serialize(() => {

    db.run(`
      CREATE TABLE IF NOT EXISTS causas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        descripcion TEXT NOT NULL,
        fecha_creacion TEXT NOT NULL,
        estado TEXT DEFAULT 'activa'
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS apoyos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        causa_id INTEGER NOT NULL,
        nombre TEXT NOT NULL,
        comentario TEXT,
        fecha TEXT NOT NULL,
        FOREIGN KEY(causa_id) REFERENCES causas(id)
      )
    `);

    console.log("Tablas verificadas correctamente.");

  });

});

module.exports = db;