// traemos express, que es el programa que crea el servidor
const express = require('express');

// traemos cors, que deja que otras paginas hablen con mi servidor
const cors = require('cors');

// con esto leemos las claves secretas del archivo .env
require('dotenv').config();

// traemos la funcion que conecta con la base de datos
const connectDB = require('./config/db');

// ejecutamos la conexion
connectDB();

// traemos las rutas de usuarios que hicimos en routes/auth.routes.js
const authRoutes = require('./routes/auth.routes');

// aqui creamos el servidor, la variable app es el servidor como tal
const app = express();

// con esto el servidor entiende cuando le llegan datos en formato json
app.use(express.json());

// con esto dejamos que otras paginas se conecten a mi servidor
app.use(cors());

// aqui le decimos al servidor que use esas rutas y que todas empiecen con /api/users
// o sea que /register queda como /api/users/register
app.use('/api/users', authRoutes);

// el puerto es como el numero de la puerta por donde entra la gente a mi servidor
// sale del .env y si no existe usa el 3000
const PORT = process.env.PORT || 3000;

// aqui le decimos al servidor que se encienda y escuche en ese puerto
app.listen(PORT, () => {
  console.log('Servidor escuchando en el puerto ' + PORT);
});