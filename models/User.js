// traemos mongoose para poder crear el molde del usuario
const mongoose = require('mongoose');

// el esquema es como el molde de un usuario: que datos tiene y de que tipo
const userSchema = new mongoose.Schema({
  // required significa que es obligatorio, sin este dato no se puede crear el usuario
  nombre: { type: String, required: true },

  // unique significa que no puede haber dos usuarios con el mismo correo
  correo: { type: String, required: true, unique: true },

  password: { type: String, required: true },

  // estos dos no son obligatorios, cambialos por lo que pida tu proyecto
  telefono: { type: String },
  ciudad: { type: String }
});

// creamos el modelo con el nombre User y lo exportamos para usarlo en otros archivos
module.exports = mongoose.model('User', userSchema);