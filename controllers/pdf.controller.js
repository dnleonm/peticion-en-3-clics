const PDFDocument = require("pdfkit");
const db = require("../config/db");

function obtenerCausa(causaId) {

  return new Promise((resolve, reject) => {

    db.get(

      "SELECT * FROM causas WHERE id = ?",

      [causaId],

      (error, fila) => {

        if (error) {
          reject(error);
          return;
        }

        resolve(fila);

      }

    );

  });

}

function obtenerApoyos(causaId) {

  return new Promise((resolve, reject) => {

    db.all(

      "SELECT * FROM apoyos WHERE causa_id = ? ORDER BY id ASC",

      [causaId],

      (error, filas) => {

        if (error) {
          reject(error);
          return;
        }

        resolve(filas);

      }

    );

  });

}

exports.generarPdfCausa = async (req, res) => {

  try {

    const { causaId } = req.params;

    const causa = await obtenerCausa(causaId);

    if (!causa) {

      return res.status(404).json({

        ok: false,
        mensaje: "Causa no encontrada."

      });

    }

    const apoyos = await obtenerApoyos(causaId);

    const documento = new PDFDocument({

      margin: 50,
      size: "LETTER"

    });

    const nombreArchivo = `peticion-causa-${causa.id}.pdf`;

    res.setHeader("Content-Type", "application/pdf");

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${nombreArchivo}"`
    );

    documento.pipe(res);

    documento
      .fontSize(20)
      .text("Petición en 3 Clics", {
        align: "center"
      });

    documento.moveDown();

    documento
      .fontSize(14)
      .text("Documento colectivo de práctica", {
        align: "center"
      });

    documento.moveDown();

    documento
      .fontSize(10)
      .text(
        "Advertencia: Este documento es un borrador de práctica generado con fines pedagógicos. Debe revisarse antes de cualquier uso formal. No constituye una radicación automática, no certifica identidad real de los apoyos registrados y no reemplaza asesoría jurídica.",
        {
          align: "justify"
        }
      );

    documento.moveDown();

    documento.text(
      `Fecha de generación: ${new Date().toLocaleString()}`
    );

    documento.moveDown();

    documento
      .fontSize(16)
      .text("1. Causa comunitaria", {
        underline: true
      });

    documento.moveDown(0.5);

    documento.fontSize(12);

    documento.text(`Título: ${causa.titulo}`);

    documento.moveDown(0.5);

    documento.text(`Descripción: ${causa.descripcion}`);

    documento.moveDown(0.5);

    documento.text(`Fecha de creación: ${causa.fecha_creacion}`);

    documento.moveDown();

    documento
      .fontSize(16)
      .text("2. Resumen", {
        underline: true
      });

    documento.moveDown(0.5);

    documento
      .fontSize(12)
      .text(`Total de apoyos registrados: ${apoyos.length}`);

    documento.moveDown();

    documento
      .fontSize(16)
      .text("3. Apoyos", {
        underline: true
      });

    documento.moveDown();

    if (apoyos.length === 0) {

      documento
        .fontSize(12)
        .text("No existen apoyos registrados.");

    } else {

      apoyos.forEach((apoyo, indice) => {

        documento
          .fontSize(12)
          .text(`${indice + 1}. ${apoyo.nombre}`);

        documento
          .fontSize(10)
          .text(`Comentario: ${apoyo.comentario || "Sin comentario."}`);

        documento
          .fontSize(10)
          .text(`Fecha: ${apoyo.fecha}`);

        documento.moveDown(0.5);

      });

    }

    documento.addPage();

    documento
      .fontSize(16)
      .text("4. Cierre", {
        underline: true
      });

    documento.moveDown();

    documento
      .fontSize(12)
      .text(
        "Este documento organiza una causa comunitaria y sus apoyos registrados en la plataforma Petición en 3 Clics. Su finalidad es exclusivamente pedagógica y debe revisarse antes de cualquier uso formal.",
        {
          align: "justify"
        }
      );

    documento.end();

  } catch (error) {

    console.error(error);

    return res.status(500).json({

      ok: false,
      mensaje: "No fue posible generar el PDF."

    });

  }

};