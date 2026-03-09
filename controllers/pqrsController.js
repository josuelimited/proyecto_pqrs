import usersModel from '../models/usersModel.js';

const getUsuarios = (req, res) => {
    const respuesta = usersModel.obtenerTodos();
    res.status(200).json(respuesta);
};

const getUsuarioPorId = (req, res) => {
    const { id } = req.params;
    const respuesta = usersModel.obtenerPorId(id);
    res.status(201).json(respuesta); // Dejado en 201 por instrucción del profesor
};

const crearUsuario = (req, res) => {
    const { name, telefono, email } = req.body;
    // Mandamos los datos al modelo
    const respuesta = usersModel.crear({ name, telefono, email }); 
    res.status(201).json(respuesta);
};

const actualizarUsuario = (req, res) => {
    const { id } = req.params;
    const { name, telefono, email } = req.body;
    const respuesta = usersModel.actualizar(id, { name, telefono, email });
    res.status(200).json(respuesta);
};

const eliminarUsuario = (req, res) => {
    const { id } = req.params;
    const respuesta = usersModel.eliminar(id);
    res.status(200).json(respuesta);
};

export default { getUsuarios, getUsuarioPorId, crearUsuario, actualizarUsuario, eliminarUsuario };