# syntax=docker/dockerfile:1
FROM node:24-alpine

ENV NODE_ENV=production
WORKDIR /app

# Primero solo las dependencias: esta capa se reutiliza si no cambian.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY src/ ./src/

ARG VERSION=dev
ENV APP_VERSION=${VERSION} \
    PORT=3000
LABEL org.opencontainers.image.title="practica-final-devops" \
      org.opencontainers.image.description="Hola Mundo con Express - Práctica final Electiva 2 (DevOps), ITLA" \
      org.opencontainers.image.version="${VERSION}" \
      org.opencontainers.image.source="https://github.com/yojairoivan-sketch/practica-final-devops" \
      org.opencontainers.image.authors="Yojairo Rodriguez"

EXPOSE 3000

# La imagen oficial trae el usuario "node" sin privilegios.
USER node

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget -qO- "http://127.0.0.1:${PORT}/health" || exit 1

CMD ["node", "src/server.js"]
