import express from 'express';
import {userTokenVerification} from '../middlewares/middlewares.js';
import { handleCreateNewUser, handleDeleteUser, handleGetAllUsers, handleGetUserByFilter, handleUpdateUser } from '../controller/userController.js';

const userRouter = express.Router();

userRouter.get('/',userTokenVerification, handleGetAllUsers);
userRouter.get('/:id',userTokenVerification, handleGetUserByFilter);
userRouter.post('/',userTokenVerification,handleCreateNewUser);
userRouter.patch('/:id',userTokenVerification,handleUpdateUser);
userRouter.delete('/:id',userTokenVerification,handleDeleteUser);

export default userRouter;