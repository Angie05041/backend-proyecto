// traemos el molde de usuario que hicimos antes
const User = require('../models/User');

// peticion es lo que manda el usuario, respuesta es lo que nosotros le devolvemos
const register = async (peticion, respuesta) => {
  try {
    // sacamos los datos que llegan dentro del body de la peticion
    const { nombre, correo, password, telefono, ciudad } = peticion.body;

    // creamos el usuario en la base de datos con esos datos
    const nuevoUsuario = await User.create({ nombre, correo, password, telefono, ciudad });

    // 201 significa creado con exito
    respuesta.status(201).json({ mensaje: 'Usuario creado', usuario: nuevoUsuario });
  } catch (error) {
    // 500 significa que algo fallo en el servidor
    respuesta.status(500).json({ mensaje: 'Error al registrar', error: error.message });
  }
};

const login = async (peticion, respuesta) => {
  try {
    // 1. guardamos en variables el correo y el password que llegan en el body
    const { correo, password } = peticion.body;

    // 2. buscamos en la base de datos un usuario que tenga ese correo
    const user = await User.findOne({ correo });

    // 3. si no existe devolvemos 404 (not found)
    if (!user) {
      return respuesta.status(404).json({ mensaje: 'Usuario no encontrado' });
    }

    // 4. si existe comparamos el password que llego con el que esta guardado
    // 5. si no coinciden devolvemos 400 (bad request)
    if (user.password !== password) {
      return respuesta.status(400).json({ mensaje: 'Password incorrecto' });
    }

    // si todo coincide devolvemos 200 (peticion exitosa)
    respuesta.status(200).json({ mensaje: 'Inicio de sesion exitoso' });
  } catch (error) {
    respuesta.status(500).json({ mensaje: 'Error en el login', error: error.message });
  }
};

// exportamos las dos funciones para usarlas en las rutas
module.exports = { register, login };