import express from 'express';
import { addTodos, deleteTodos, editTodos, getTodos } from '../controllers/controller.todo';

const routerTodo = express.Router();

routerTodo.get('/todo', getTodos);
routerTodo.post('/add-todo', addTodos);
routerTodo.put('/edit-todo/:id', editTodos);
routerTodo.delete('/delete-todo/:id', deleteTodos);

export default routerTodo;
