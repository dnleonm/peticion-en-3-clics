const db = require("../config/db");

// ======================================
// Listar apoyos de una causa
// ======================================

function listarApoyosPorCausa(req, res) {

  const { causaId } = req.params;

  db.all(

    "SELECT * FROM apoyos WHERE causa_id = ? ORDER BY id DESC",

    [causaId],

    (error, filas) => {

      if (error) {

        return res.status(500).json({
          ok: false,
          mensaje: "No fue posible consultar los apoyos."
        });

      }

      res.json({
        ok: true,
        total: filas.length,
        apoyos: filas
      });

    }

  );

}

// ======================================
// Registrar apoyo
// ======================================

function crearApoyo(req, res) {

  const {
    causa_id,
    nombre,
    comentario
  } = req.body;

  if (!causa_id || !nombre) {

    return res.status(400).json({
      ok: false,
      mensaje: "La causa y el nombre son obligatorios."
    });

  }

  const fecha = new Date().toISOString();

  db.run(

    `
      INSERT INTO apoyos
      (causa_id, nombre, comentario, fecha)
      VALUES (?, ?, ?, ?)
    `,

    [
      causa_id,
      nombre,
      comentario || "",
      fecha
    ],

    function (error) {

      if (error) {

        return res.status(500).json({
          ok: false,
          mensaje: "No fue posible registrar el apoyo."
        });

      }

      res.status(201).json({
        ok: true,
        mensaje: "Apoyo registrado correctamente.",
        id: this.lastID
      });

    }

  );

}

module.exports = {
  listarApoyosPorCausa,
  crearApoyo
};