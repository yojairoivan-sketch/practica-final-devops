// Lógica pura de la app: fácil de probar con pruebas unitarias.
function crearSaludo(nombre) {
  const limpio = typeof nombre === 'string' ? nombre.trim() : '';
  if (limpio === '') {
    return '¡Hola Mundo!';
  }
  return `¡Hola, ${limpio.slice(0, 50)}!`;
}

module.exports = { crearSaludo };
