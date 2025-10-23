const express = require('express');
const app = express();
const port = 8080;

app.get('/', (req, res) => res.send('Aplicación de ejemplo CI/CD funcionando correctamente.'));

app.listen(port, () => console.log(`Servidor corriendo en http://localhost:${port}`));
