# Modelo de datos

## Tabla: causas

| Campo | Tipo |
|--------|------|
| id | INTEGER |
| titulo | TEXT |
| descripcion | TEXT |
| fecha_creacion | TEXT |
| estado | TEXT |

---

## Tabla: apoyos

| Campo | Tipo |
|--------|------|
| id | INTEGER |
| causa_id | INTEGER |
| nombre | TEXT |
| comentario | TEXT |
| fecha | TEXT |

---

## Relación

Una causa puede tener múltiples apoyos mediante el campo `causa_id`.