// Pruebas de las rutas HTTP: levanta la app en un puerto libre y la consulta con fetch.
const test = require('node:test');
const assert = require('node:assert/strict');
const { crearApp } = require('../src/app');

let server;
let base;

test.before(async () => {
  server = crearApp().listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

test.after(() => server.close());

test('GET / muestra el Hola Mundo', async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/html/);
  assert.match(await res.text(), /¡Hola Mundo!/);
});

test('GET /?nombre= saluda por nombre y escapa HTML', async () => {
  const res = await fetch(`${base}/?nombre=${encodeURIComponent('<b>Ana</b>')}`);
  const html = await res.text();
  assert.match(html, /¡Hola, &lt;b&gt;Ana&lt;\/b&gt;!/);
  assert.doesNotMatch(html, /<b>Ana<\/b>/);
});

test('GET /api/saludo devuelve JSON', async () => {
  const res = await fetch(`${base}/api/saludo?nombre=ITLA`);
  assert.equal(res.status, 200);
  const cuerpo = await res.json();
  assert.equal(cuerpo.mensaje, '¡Hola, ITLA!');
});

test('GET /health responde ok', async () => {
  const res = await fetch(`${base}/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { estado: 'ok' });
});

test('una ruta inexistente da 404', async () => {
  const res = await fetch(`${base}/no-existe`);
  assert.equal(res.status, 404);
});
