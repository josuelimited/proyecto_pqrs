import { Router } from 'express';
// Importamos el controlador que acabamos de hacer
import usersController from '../controllers/usersController.js';

const userRouter = Router();

// Rutas limpias conectadas a sus controladores
userRouter.get('/', usersController.getUsuarios);
userRouter.get('/:id', usersController.getUsuarioPorId);
userRouter.post('/', usersController.crearUsuario);
userRouter.put('/:id', usersController.actualizarUsuario);
userRouter.delete('/:id', usersController.eliminarUsuario);

export default userRouter;