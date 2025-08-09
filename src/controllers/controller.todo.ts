import { NextFunction, Request, Response } from 'express';
import { modelAddTodos, modelDeleteTodos, modelEditTodos, modelGetTodos } from '../models/model.todo';

export const getTodos = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const todos = await modelGetTodos();
    res.json(todos);
  } catch (error) {
    next(error);
  }
};

export const addTodos = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const todo = await modelAddTodos(req);
    res.json(todo);
  } catch (error) {
    next(error);
  }
};

export const editTodos = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const todo = await modelEditTodos(Number(req.params.id), req);
    res.json(todo);
  } catch (error) {
    next(error);
  }
};

export const deleteTodos = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const todo = await modelDeleteTodos(Number(req.params.id));
    res.json(todo);
  } catch (error) {
    next(error);
  }
};
