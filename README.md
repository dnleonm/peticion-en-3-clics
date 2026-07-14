# Petición en 3 Clics

## Descripción

Petición en 3 Clics es una aplicación desarrollada con Node.js, Express y SQLite que busca facilitar el registro de causas ciudadanas y el seguimiento de apoyos mediante una API REST sencilla y organizada.

Este proyecto corresponde al reto final del curso **Programadores para la Paz**.

---

## Tecnologías utilizadas

- Node.js
- Express
- SQLite
- dotenv
- JavaScript

---

## Funcionalidades implementadas (v0.1.0)

### API de Causas

- Crear una causa
- Listar todas las causas
- Consultar una causa por ID

### API de Apoyos

- Registrar un apoyo
- Consultar los apoyos asociados a una causa

---

## Estructura del proyecto

```
peticion-en-3-clics/

config/
controllers/
docs/
public/
routes/

app.js
package.json
README.md
```

---

## Estado del proyecto

Versión actual:

**v0.1.0**

Estado:

✅ Backend inicial funcional

---

## Autor

Nicolás León Martínez

## Interfaz visual

La Clase 57 incorpora una interfaz web accesible desde la ruta `/` que permite:

- Crear causas comunitarias.
- Consultar las causas registradas.
- Registrar apoyos ciudadanos.
- Visualizar el contador de apoyos por causa.
- Mostrar comentarios asociados a cada apoyo.

## Regla de privacidad

El formulario de apoyos solicita únicamente:

- Nombre de práctica.
- Comentario opcional.

No solicita información sensible como:

- Cédula.
- Teléfono.
- Dirección.
- Correos electrónicos reales.
- Datos personales o de terceros.

## Generación de PDF

La Clase 58 agrega la generación de un PDF colectivo para cada causa comunitaria.

Ruta disponible:

```txt
GET /api/pdf/:causaId
```

Ejemplo:

```bash
curl -L http://localhost:3000/api/pdf/1 --output peticion-causa-1.pdf
```

El PDF incluye:

- Advertencia jurídica.
- Fecha de generación.
- Título de la causa.
- Descripción.
- Total de apoyos registrados.
- Listado de apoyos.
- Comentarios.
- Cierre pedagógico.

## Advertencia

El PDF es un documento de práctica. No constituye radicación automática ante ninguna entidad, no certifica identidad real de los apoyos registrados y debe revisarse antes de cualquier uso formal.