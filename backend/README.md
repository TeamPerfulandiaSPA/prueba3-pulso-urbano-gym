# 🏋️ Pulso Urbano Gym — Gestión de Gimnasio

Documentación técnica y funcional del sistema **Pulso Urbano Gym**, desarrollado con **Spring Boot 4.0.2 + SQLite** (Backend) y **React + Vite + React-Bootstrap + Axios + Vitest** (Frontend).

---

## 1. 🎯 Definición del Proyecto
Aplicación de gestión operativa para una cadena de gimnasios urbanos. Permite administrar sedes físicas, configurar planes de membresía con tarifas y límites semanales, gestionar socios (activación y suspensión de membresías), programar clases grupales con control de aforo y procesar inscripciones o cancelaciones de cupos en tiempo real.

---

## 2. 🗺️ Mapa del Sitio (Frontend React)
```text
🏠 Pulso Urbano Gym (/)
├── 🏢 /sucursales                # Gestión de sedes físicas del gimnasio (CRUD)
├── 💳 /planes                    # Catálogo de planes de membresía y valores mensuales
├── 🏃 /socios                    # Padrón de socios y control de estado (ACTIVO / SUSPENDIDO)
├── 📅 /clases                    # Cartelera de clases grupales, instructores y cupos libres
└── ✅ /reservas                  # Inscripción de socios activos a clases y cancelación de cupos
```

---

## 3. 🚀 Cómo Levantar y Probar el Repositorio

### ⚙️ Backend (Spring Boot — Puerto `8083`)
1. Clonar el repositorio e ingresar a la carpeta raíz del backend.
2. Ejecutar el servidor con Maven Wrapper:
   ```bash
   ./mvnw spring-boot:run
   ```
3. Verificar la creación automática de `pulsourbano.db` con sedes, planes, un socio `ACTIVO`, un socio `SUSPENDIDO` y una clase sin cupos (`0`) precargados.
4. Abrir la documentación interactiva **Swagger UI**:
   * 🔗 `http://localhost:8083/swagger-ui/index.html`
5. **Prueba rápida de humo en Swagger:**
   * Ejecutar `POST /api/v1/reservas` usando el ID del socio `SUSPENDIDO` o de la clase con `0` cupos para verificar los mensajes de validación `400 Bad Request`.

### 💻 Frontend (React + Vite — Puerto `5173`)
1. Ingresar a la carpeta del proyecto React e instalar dependencias:
   ```bash
   npm install
   ```
2. Verificar en `src/api/axiosConfig.js` que la URL base apunte a `http://localhost:8083/api/v1`.
3. Levantar el entorno de desarrollo:
   ```bash
   npm run dev
   ```
4. Ejecutar la suite de pruebas con **Vitest**:
   ```bash
   npm test
   ```

---

## 4. 📋 Casos de Uso Principales (50% Evaluación Código)
| Código | Caso de Uso | Flujo Principal y Regla de Negocio | Endpoints Involucrados |
| :--- | :--- | :--- | :--- |
| **CU-01** | 🏢 **Gestión de Sedes y Planes** | Administrar las sucursales del gimnasio y los planes de membresía disponibles. | `GET / POST / PUT / DELETE` `/api/v1/sucursales` y `/planes` |
| **CU-02** | 🏃 **Inscripción y Estado de Socios** | Registrar socios asignándoles un plan y permitir alternar su estado entre `ACTIVO` y `SUSPENDIDO`. | `POST /api/v1/socios` <br> `PATCH /api/v1/socios/{id}/estado` |
| **CU-03** | 📅 **Programación de Clases** | Crear clases asociando disciplina, instructor, horario, sucursal y aforo inicial (`cuposDisponibles`). | `GET /api/v1/clases/disponibles` <br> `POST /api/v1/clases` |
| **CU-04** | ✅ **Reserva de Cupo en Clase** | Validar socio `ACTIVO`, clase con cupos (`> 0`) y sin reserva duplicada; descontar 1 cupo y confirmar. | `POST /api/v1/reservas` |
| **CU-05** | 🔄 **Cancelación de Reserva** | Cambiar el estado de la reserva a `CANCELADA` y reintegrar automáticamente 1 cupo a la clase grupal. | `PATCH /api/v1/reservas/{id}/cancelar` |