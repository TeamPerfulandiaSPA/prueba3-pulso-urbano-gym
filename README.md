# 🏋️ Pulso Urbano Gym — Sumativa N°3 (Fullstack Arcade Edition)

**Proyecto asignado:** Mundo C · Pulso Urbano Gym (`spring-pulso-urbano-gym`, puerto 8083)
**Ramo:** DSY1104 Desarrollo Fullstack II

## 👥 Integrantes

| Player | Integrante | Rol |
|---|---|---|
| 1 | [Nombre] | Arquitecta & API Master: axiosConfig, servicios, rutas y menú |
| 2 | [Nombre] | CU-01 Sucursales y CU-02 Planes de Membresía |
| 3 | [Nombre] | CU-03 Socios y CU-04 Reservas de Clases |
| 4 | [Nombre] | QA Tester & Integradora: tests con Vitest, integración y video |

## 🚀 Cómo ejecutar

1. Backend: en la carpeta `backend/`, ejecutar `mvnw.cmd spring-boot:run` (Swagger en http://localhost:8083/swagger-ui/index.html)
2. Frontend:
   ```bash
   npm install
   npm run dev
   npm test
   ```

## 🗺️ Rutas

| Ruta | Caso de uso |
|---|---|
| `/sucursales` | CU-01 Gestión de Sucursales |
| `/membresia` | CU-02 Planes de Membresía |
| `/socios` | CU-03 Gestión de Socios (PATCH de estado) |
| `/clases` | CU-04 Reservas de Clases (descuento de cupos, cancelación y errores 400) |

## 🧪 Pruebas

`npm test` ejecuta 5 suites (19 pruebas) en `src/tests/`, usando `vi.mock()` para simular los servicios de la API.