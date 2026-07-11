const db = require("../config/db");

// ======================================
// Obtener todas las causas
// ======================================

function listarCausas(req, res) {

  db.all(
    "SELECT * FROM causas ORDER BY id DESC",
    [],
    (error, filas) => {

      if (error) {
        return res.status(500).json({
          ok: false,
          mensaje: "No fue posible consultar las causas."
        });
      }

      res.json({
        ok: true,
        total: filas.length,
        causas: filas
      });

    }
  );

}

// ======================================
// Obtener una causa por ID
// ======================================

function obtenerCausa(req, res) {

  const { id } = req.params;

  db.get(

    "SELECT * FROM causas WHERE id = ?",

    [id],

    (error, fila) => {

      if (error) {

        return res.status(500).json({
          ok: false,
          mensaje: "No fue posible consultar la causa."
        });

      }

      if (!fila) {

        return res.status(404).json({
          ok: false,
          mensaje: "La causa no existe."
        });

      }

      res.json({
        ok: true,
        causa: fila
      });

    }

  );

}

// ======================================
// Crear causa
// ======================================

function crearCausa(req, res) {

  const { titulo, descripcion } = req.body;

  if (!titulo || !descripcion) {

    return res.status(400).json({
      ok: false,
      mensaje: "Título y descripción son obligatorios."
    });

  }

  const fecha = new Date().toISOString();

  db.run(

    `
      INSERT INTO causas
      (titulo, descripcion, fecha_creacion)
      VALUES (?, ?, ?)
    `,

    [titulo, descripcion, fecha],

    function (error) {

      if (error) {

        return res.status(500).json({
          ok: false,
          mensaje: "No fue posible registrar la causa."
        });

      }

      res.status(201).json({
        ok: true,
        mensaje: "Causa creada correctamente.",
        id: this.lastID
      });

    }

  );

}

module.exports = {
  listarCausas,
  obtenerCausa,
  crearCausa
};