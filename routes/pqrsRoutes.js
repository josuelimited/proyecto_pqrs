import { Router } from 'express';

const userRouter = Router();

// GET: Obtener todos los usuarios
userRouter.get('/', (req, res) => {
    res.json({
        msn: "lista de usuario",
        data: []
    });
});

// GET: Obtener un usuario por ID
userRouter.get('/:id', (req, res) => {
    const { id } = req.params;
    res
        .status(201) // Dejado en 201 tal como lo tiene tu instructor en la foto
        .json({
            msn: "Usuario consultado correctamente",
            data: [{
                id: id
            }]
        });
});

// POST: Crear un nuevo usuario
// POST: Crear un nuevo usuario
userRouter.post('/', (req, res) => {
    const { name, telefono, email } = req.body;
    res
        .status(201)
        .json({
            msn: "Usuario creado correctamente",
            data: {
                name,
                telefono,
                email
            }
        });
});


// PUT: Actualizar un usuario existente
userRouter.put('/:id', (req, res) => {
    const { id } = req.params;
    const { name, telefono, email } = req.body;
    res
        .status(200) // Código 200 según la tabla del SENA
        .json({
            msn: "Usuario actualizado correctamente",
            data: {
                id,
                name,
                telefono,
                email

            }
        });
});

// DELETE: Eliminar un usuario
userRouter.delete('/:id', (req, res) => {
    const { id } = req.params;
    res
        .status(200) // Código 200 según la tabla del SENA
        .json({
            msn: "Usuario eliminado correctamente",
            data: {
                id: id
            }
        });
});

export default userRouter;