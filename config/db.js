// traemos mongoose, que es el programa que habla con la base de datos
const mongoose = require('mongoose');

// esta funcion es la que se encarga de conectar con la base de datos
const connectDB = async () => {
  // try significa intenta hacer esto, y si algo sale mal salta al catch
  try {
    // aqui nos conectamos usando la direccion que guardamos en el .env
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Base de datos conectada');
  } catch (error) {
    // aqui caemos solo si la conexion fallo, mostramos el error
    console.log('Error al conectar la base de datos: ' + error.message);
    // y apagamos el servidor porque sin base de datos no sirve de mucho
    process.exit(1);
  }
};

// exportamos la funcion para poder usarla en index.js
module.exports = connectDB;