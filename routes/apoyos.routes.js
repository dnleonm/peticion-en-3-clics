const express = require("express");

const {

  listarApoyosPorCausa,
  crearApoyo

} = require("../controllers/apoyos.controller");

const router = express.Router();

router.get("/:causaId", listarApoyosPorCausa);

router.post("/", crearApoyo);

module.exports = router;