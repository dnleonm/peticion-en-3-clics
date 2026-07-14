# Bitácora Clase 58

## Datos

**Nombre:** Nicolás León Martínez

**Fecha:** 13 de julio de 2026

**Clase:** 58

**Proyecto:** Petición en 3 Clics

**Rama:** clase-58-pdf-peticion-colectiva

---

## Comunicaciones

**¿Por qué es útil convertir los apoyos en un documento PDF?**

Porque organiza la información de manera clara, facilita su consulta y permite compartir una evidencia estructurada de la participación comunitaria.

**¿Qué debe comunicar el PDF?**

Debe presentar la causa, los apoyos registrados y la advertencia de uso pedagógico de forma clara y comprensible.

**¿Qué no debería exagerar el PDF?**

No debe presentar los apoyos como una certificación oficial ni afirmar hechos que no hayan sido verificados.

---

## Jurídico

**¿Por qué el PDF es un borrador de práctica?**

Porque tiene fines pedagógicos y debe revisarse antes de cualquier uso formal.

**¿Qué advertencia debe incluir?**

Que no constituye una radicación automática, no certifica la identidad real de los apoyos y no reemplaza asesoría jurídica.

**¿Qué datos no deben aparecer?**

Cédulas, teléfonos, direcciones, datos sensibles o información de menores.

---

## Tecnología

**Dependencia instalada**

- pdfkit

**Ruta que genera el PDF**

- GET /api/pdf/:causaId

**Información incluida**

- Causa comunitaria.
- Total de apoyos.
- Comentarios.
- Advertencia jurídica.
- Cierre pedagógico.

**¿Cómo probaste la descarga?**

Mediante la ruta `/api/pdf/1` y el botón "Descargar PDF" desde la interfaz.

---

## Debate en clase

Un documento colectivo debe ser claro, prudente y revisable para organizar la participación comunitaria sin generar interpretaciones equivocadas ni comprometer la privacidad de las personas.

---

## Evidencia

- PDF generado: Sí.
- Descarga desde navegador: Sí.
- Ruta `/api/pdf/:causaId`: Funcional.
- Commit realizado: Pendiente.

---

## Observaciones

Se integró exitosamente la generación de documentos PDF al proyecto Petición en 3 Clics, consolidando la información de causas y apoyos en un formato descargable con advertencias jurídicas y fines pedagógicos.