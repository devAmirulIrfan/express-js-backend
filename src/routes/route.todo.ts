import express from 'express';
import { addTodos, deleteTodos, editTodos, getTodos } from '../controllers/controller.todo';
import { middlewareJwtAuthenticator } from '../middleware/middleware.jwt-authenticator';

const routerTodo = express.Router();

routerTodo.get('/todo', getTodos);
routerTodo.post('/add-todo', middlewareJwtAuthenticator, addTodos);
routerTodo.put('/edit-todo/:id', middlewareJwtAuthenticator, editTodos);
routerTodo.delete('/delete-todo/:id', middlewareJwtAuthenticator, deleteTodos);

export default routerTodo;
