const express = require('express');
const os = require('os');
const { crearSaludo } = require('./saludo');

const VERSION = process.env.APP_VERSION || 'dev';

function escaparHtml(texto) {
  return texto.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function crearApp() {
  const app = express();
  app.disable('x-powered-by');

  app.get('/', (req, res) => {
    const saludo = escaparHtml(crearSaludo(req.query.nombre));
    res.type('html').send(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hola Mundo - Práctica Final DevOps</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #f4f6f8; color: #1f2933;
           display: flex; min-height: 100vh; margin: 0; align-items: center; justify-content: center; }
    main { background: #fff; padding: 2.5rem 3rem; border-radius: 12px;
           box-shadow: 0 4px 16px rgba(0,0,0,.08); max-width: 34rem; }
    h1 { margin-top: 0; color: #2f855a; }
    dt { font-weight: 600; }
    dd { margin: 0 0 .6rem 0; font-family: ui-monospace, monospace; }
    footer { margin-top: 1.5rem; font-size: .9rem; color: #52606d; }
  </style>
</head>
<body>
  <main>
    <h1>${saludo}</h1>
    <p>Práctica final de DevOps: GitHub → pruebas → Docker Hub → producción, todo automático con GitHub Actions.</p>
    <dl>
      <dt>Versión</dt><dd>${escaparHtml(VERSION)}</dd>
      <dt>Contenedor</dt><dd>${escaparHtml(os.hostname())}</dd>
      <dt>Node.js</dt><dd>${process.version}</dd>
    </dl>
    <p>Prueba también <code>/?nombre=TuNombre</code> o <code>/api/saludo?nombre=TuNombre</code>.</p>
    <footer>Yojairo Rodriguez — Electiva 2, ITLA</footer>
  </main>
</body>
</html>`);
  });

  app.get('/api/saludo', (req, res) => {
    res.json({ mensaje: crearSaludo(req.query.nombre), version: VERSION });
  });

  app.get('/health', (req, res) => {
    res.json({ estado: 'ok' });
  });

  return app;
}

module.exports = { crearApp, VERSION };
