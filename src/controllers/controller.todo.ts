import { Request, Response } from 'express';
import { modelAddTodos, modelDeleteTodos, modelEditTodos, modelGetTodos } from '../models/model.todo';

export const getTodos = async (_req: Request, res: Response) => {
  try {
    const todos = await modelGetTodos();
    res.json(todos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
};

export const addTodos = async (req: Request, res: Response) => {
  try {
    const todo = await modelAddTodos(req);
    res.json(todo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
};

export const editTodos = async (req: Request, res: Response) => {
  try {
    const todo = await modelEditTodos(Number(req.params.id), req);
    res.json(todo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
};

export const deleteTodos = async (req: Request, res: Response) => {
  try {
    const todo = await modelDeleteTodos(Number(req.params.id));
    res.json(todo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
};
