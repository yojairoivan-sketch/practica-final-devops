// Pruebas unitarias de la función crearSaludo.
const test = require('node:test');
const assert = require('node:assert/strict');
const { crearSaludo } = require('../src/saludo');

test('sin nombre devuelve "¡Hola Mundo!"', () => {
  assert.equal(crearSaludo(), '¡Hola Mundo!');
});

test('con nombre saluda a esa persona', () => {
  assert.equal(crearSaludo('Yojairo'), '¡Hola, Yojairo!');
});

test('ignora espacios y nombres vacíos', () => {
  assert.equal(crearSaludo('   '), '¡Hola Mundo!');
  assert.equal(crearSaludo('  Ana  '), '¡Hola, Ana!');
});

test('si no es texto devuelve el saludo por defecto', () => {
  assert.equal(crearSaludo(42), '¡Hola Mundo!');
  assert.equal(crearSaludo(['a', 'b']), '¡Hola Mundo!');
});

test('recorta nombres muy largos a 50 caracteres', () => {
  const largo = 'x'.repeat(80);
  assert.equal(crearSaludo(largo), `¡Hola, ${'x'.repeat(50)}!`);
});
