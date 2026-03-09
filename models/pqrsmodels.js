// Funciones que simulan la base de datos
const obtenerTodos = () => {
    return {
        msn: "lista de usuario",
        data: []
    };
};

const obtenerPorId = (id) => {
    return {
        msn: "Usuario consultado correctamente",
        data: [{ id: id }]
    };
};

const crear = (datosUsuario) => {
    return {
        msn: "Usuario creado correctamente",
        data: datosUsuario
    };
};

const actualizar = (id, datosUsuario) => {
    return {
        msn: "Usuario actualizado correctamente",
        data: { id: id, ...datosUsuario } // El operador '...' junta el id con el resto de los datos
    };
};

const eliminar = (id) => {
    return {
        msn: "Usuario eliminado correctamente",
        data: { id: id }
    };
};

export default { obtenerTodos, obtenerPorId, crear, actualizar, eliminar };