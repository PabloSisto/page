# Feria de Artesanias

MVP de sitio web para una feria de artesanias con:

- `frontend`: React + Vite
- `backend`: Java 17 + Spring Boot

## Que incluye

- Landing principal con presentacion de la feria
- Galeria de fotos de referencia
- Formulario para recibir avisos de eventos y descuentos
- Formulario para postulacion de nuevos feriantes
- API REST simple con almacenamiento en memoria

## Ejecutar backend

```bash
cd backend
mvn spring-boot:run
```

Backend disponible en `http://localhost:8080`.

## Ejecutar frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend disponible en `http://localhost:5173`.

## Inicio automatico

En Windows podes levantar todo junto con:

```bat
start-feria.bat
```

O directamente:

```powershell
.\start-feria.ps1
```

El script:

- cierra procesos viejos que esten usando `8080` y `5173`
- inicia el backend en una ventana de PowerShell
- inicia el frontend en otra ventana
- espera a que ambos servicios respondan
- abre `http://localhost:5173` en el navegador

## Si ya habias instalado dependencias del frontend

Como el proyecto quedo ajustado para `Node 16`, si antes se instalaron paquetes de `Vite 5` conviene reinstalar:

```powershell
cd frontend
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm.cmd install
```

## Endpoints

- `GET /api/fair-info`
- `POST /api/subscriptions`
- `POST /api/vendor-applications`

## Siguiente paso recomendado

Reemplazar textos, fotos y datos de ejemplo por la informacion real de la feria de tu suegra, y luego conectar el backend a una base de datos como PostgreSQL.
