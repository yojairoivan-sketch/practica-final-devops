# Práctica Final DevOps — CI/CD con GitHub

[![CI/CD](https://github.com/yojairoivan-sketch/practica-final-devops/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/yojairoivan-sketch/practica-final-devops/actions/workflows/ci-cd.yml)

Aplicación web "Hola Mundo" en **Node.js + Express** con pruebas unitarias, `Dockerfile` y un pipeline de **GitHub Actions** que, en cada push a `main`, instala dependencias, ejecuta las pruebas, sube la imagen a **Docker Hub** y la publica en producción en **Render**.

| | |
|---|---|
| **App en producción** | https://practica-final-devops-ygq5.onrender.com |
| **Repositorio** | https://github.com/yojairoivan-sketch/practica-final-devops |
| **Imagen en Docker Hub** | https://hub.docker.com/r/yojairo/practica-final-devops |
| **Ejecuciones del pipeline** | https://github.com/yojairoivan-sketch/practica-final-devops/actions |

## Estructura

```
.
├── src/
│   ├── saludo.js        # Lógica pura: crearSaludo(nombre)
│   ├── app.js           # Rutas Express: /, /api/saludo, /health
│   └── server.js        # Arranque (puerto PORT) y apagado ordenado
├── test/
│   ├── saludo.test.js   # Pruebas unitarias de crearSaludo
│   └── app.test.js      # Pruebas de las rutas HTTP
├── Dockerfile           # node:24-alpine, solo dependencias de producción, usuario sin privilegios
├── .dockerignore
├── package.json / package-lock.json
└── .github/workflows/ci-cd.yml   # Pipeline CI/CD
```

## La aplicación

| Ruta | Respuesta |
|------|-----------|
| `GET /` | Página "¡Hola Mundo!" con la versión desplegada, el contenedor y la versión de Node. Con `?nombre=Ana` saluda a esa persona. |
| `GET /api/saludo?nombre=Ana` | `{"mensaje": "¡Hola, Ana!", "version": "1.x"}` |
| `GET /health` | `{"estado": "ok"}` (lo usan el `HEALTHCHECK` de Docker y Render) |

## Pruebas unitarias

Se usa el *test runner* que trae Node (`node:test`), así no hace falta instalar Jest ni Mocha:

- `test/saludo.test.js`: la función `crearSaludo` (sin nombre, con nombre, espacios, tipos no válidos, nombres largos).
- `test/app.test.js`: levanta la app en un puerto libre y prueba las rutas (`/`, escape de HTML, `/api/saludo`, `/health`, 404).

```bash
npm ci
npm test
```

## Docker

```bash
docker build --build-arg VERSION=1.0 -t practica-final-devops .
docker run -d --name final -p 8083:3000 practica-final-devops
```

Abrir http://localhost:8083. El contenedor aparece como `healthy` en `docker ps`.

## Pipeline de GitHub Actions

Archivo: [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml). Se ejecuta con cada push a `main` (en pull requests solo corre el primer job).

```
push a main
   │
   ▼
1. Dependencias y pruebas ──► 2. Docker Hub ──────────────► 3. Producción (Render)
   - setup-node 24 (caché)      - build con Buildx             - API de Render: deploy de la
   - npm ci                     - prueba de humo del             imagen exacta (por digest)
   - npm test                     contenedor (curl)            - espera a que quede "live"
                                - push: latest, 1.<n>,         - verifica /health y la
                                  sha-<commit>                   versión en la URL pública
```

Si un job falla, los siguientes no corren: una prueba rota nunca llega a Docker Hub ni a producción.

### Secrets del repositorio

| Secret | Uso |
|--------|-----|
| `DOCKERHUB_TOKEN` | Access token de Docker Hub (Read & Write) para `docker login` |
| `RENDER_API_KEY`  | API key de Render para lanzar y consultar el deploy |

El usuario de Docker Hub, el ID del servicio de Render y la URL no son secretos y están en `env` dentro del workflow.

### Render

Web Service (plan Free) creado desde la imagen `docker.io/yojairo/practica-final-devops`, con *Health Check Path* `/health`. Render pasa la variable `PORT` y la app la usa. En el plan gratuito el servicio se duerme tras un rato sin visitas: la primera petición puede tardar cerca de un minuto.

---
Yojairo Rodriguez — Electiva 2, ITLA
