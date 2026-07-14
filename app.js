const express = require("express");
const path = require("path");
require("dotenv").config();

const db = require("./config/db");

const causasRoutes = require("./routes/causas.routes");
const apoyosRoutes = require("./routes/apoyos.routes");

const app = express();

const PORT = process.env.PORT || 3000;

// ===============================
// Middlewares
// ===============================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Archivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// ===============================
// Rutas de la API
// ===============================

app.use("/api/causas", causasRoutes);
app.use("/api/apoyos", apoyosRoutes);

// ===============================
// Ruta principal
// ===============================

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// ===============================
// Estado del servidor
// ===============================

app.get("/estado", (req, res) => {
  res.json({
    ok: true,
    mensaje: "API disponible",
    baseDatos: "SQLite conectada"
  });
});

// ===============================
// Ruta no encontrada
// ===============================

app.use((req, res) => {
  res.status(404).json({
    ok: false,
    mensaje: "Ruta no encontrada."
  });
});

// ===============================
// Inicio del servidor
// ===============================

app.listen(PORT, () => {
  console.log("=================================");
  console.log(` ${process.env.APP_NAME || "Petición en 3 Clics"}`);
  console.log("=================================");
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});