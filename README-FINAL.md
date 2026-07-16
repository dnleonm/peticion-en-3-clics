# Petición en 3 Clics - Reto Final

## Descripción

**Petición en 3 Clics** es una plataforma web desarrollada con fines pedagógicos que permite a una comunidad crear causas, registrar apoyos ciudadanos y generar un documento PDF con la información recopilada. El proyecto demuestra cómo la tecnología puede fortalecer la participación ciudadana mediante herramientas sencillas, organizadas y responsables.

---

## Objetivo

Desarrollar una solución tecnológica que permita organizar causas comunitarias, registrar apoyos ciudadanos y generar evidencia documental, promoviendo la participación democrática y el uso responsable de la tecnología.

---

## Tecnologías utilizadas

- Node.js
- Express
- SQLite
- HTML5
- CSS3
- JavaScript
- PDFKit
- Git
- GitHub
- n8n (documentado)
- Telegram (documentado)

---

## Flujo principal del sistema

1. El usuario crea una causa comunitaria desde la interfaz.
2. La causa se almacena en la base de datos SQLite.
3. Otros usuarios registran su apoyo mediante un nombre de práctica y un comentario opcional.
4. El sistema actualiza automáticamente el contador de apoyos.
5. Los comentarios quedan asociados a la causa.
6. El usuario puede descargar un documento PDF con la información organizada.
7. De forma opcional, el sistema puede integrarse con n8n y Telegram para enviar notificaciones sin compartir información sensible.

---

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

---

## Variables de entorno

```env
PORT=3000
DB_PATH=./database.sqlite
N8N_ENABLED=false
N8N_WEBHOOK_APOYO=
```

---

## Rutas principales

| Método | Ruta | Descripción |
|---------|------|-------------|
| GET | /estado | Verifica el estado del servidor |
| GET | /api/causas | Lista las causas registradas |
| POST | /api/causas | Crea una nueva causa |
| GET | /api/apoyos/:causaId | Consulta los apoyos de una causa |
| POST | /api/apoyos | Registra un nuevo apoyo |
| GET | /api/pdf/:causaId | Genera el PDF de una causa |

---

## Principios de privacidad

La plataforma fue diseñada siguiendo el principio de minimización de datos.

No solicita:

- Número de documento.
- Teléfono.
- Dirección.
- Correo electrónico real.
- Datos sensibles.

Únicamente solicita un nombre de práctica y un comentario opcional para efectos demostrativos.

---

## Advertencia jurídica

El documento PDF generado por la plataforma es un **borrador de práctica con fines pedagógicos**.

No constituye una radicación automática ante ninguna entidad.

No certifica la identidad de las personas que registran apoyos.

No reemplaza asesoría jurídica ni procedimientos administrativos oficiales.

---

## Aprendizajes del proyecto

Este proyecto permitió integrar conocimientos de:

- Desarrollo Backend con Node.js y Express.
- Bases de datos SQLite.
- APIs REST.
- Desarrollo Frontend.
- Generación de documentos PDF.
- Control de versiones con Git y GitHub.
- Organización de proyectos.
- Privacidad y protección de datos.
- Participación ciudadana y tecnología con impacto social.

---

## Autor

**Nicolás León Martínez**

Proyecto desarrollado como reto final del programa **Programadores para la Paz**.