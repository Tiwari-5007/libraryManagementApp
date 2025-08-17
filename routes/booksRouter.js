import express from 'express';
import { booksTokenVerification } from '../middlewares/middlewares.js';
import { handleCreateNewBook, handleDeleteBook, handleGetAllBooks, handleGetBookByFilter, handleUpdateBook } from '../controller/booksController.js';

const booksRouter = express.Router();

userRouter.get('/',booksTokenVerification, handleGetAllBooks);
userRouter.get('/:id',booksTokenVerification, handleGetBookByFilter);
userRouter.post('/',booksTokenVerification,handleCreateNewBook);
userRouter.patch('/:id',booksTokenVerification,handleUpdateBook);
userRouter.delete('/:id',booksTokenVerification,handleDeleteBook);

export default booksRouter;