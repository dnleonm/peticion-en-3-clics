const express = require("express");

const {

  listarCausas,
  obtenerCausa,
  crearCausa

} = require("../controllers/causas.controller");

const router = express.Router();

// Obtener todas

router.get("/", listarCausas);

// Obtener una

router.get("/:id", obtenerCausa);

// Crear

router.post("/", crearCausa);

module.exports = router;