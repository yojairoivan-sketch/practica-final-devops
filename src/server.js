const { crearApp, VERSION } = require('./app');

const PORT = Number(process.env.PORT) || 3000;

const server = crearApp().listen(PORT, () => {
  console.log(`Hola Mundo ${VERSION} escuchando en el puerto ${PORT}`);
});

// Apagado ordenado cuando Docker envía SIGTERM (docker stop).
function apagar(senal) {
  console.log(`${senal} recibido, apagando el servidor...`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 5000).unref();
}
process.on('SIGTERM', () => apagar('SIGTERM'));
process.on('SIGINT', () => apagar('SIGINT'));
