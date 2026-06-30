const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const pqrsRoutes = require('./src/routes/pqrs.routes');
app.use('/pqrs', pqrsRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://10.5.225.148:${PORT}`);
});
