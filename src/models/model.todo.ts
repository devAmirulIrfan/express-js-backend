import { Request } from 'express';
import prisma from '../models/model.prismaClient';

export async function modelGetTodos() {
  return await prisma.todo.findMany();
}

export async function modelAddTodos(req: Request) {
  return await prisma.todo.create({
    data: { title: req.body.title },
  });
}

export async function modelEditTodos(id: number, req: Request) {
  return await prisma.todo.update({
    where: { id: id },
    data: { completed: req.body.completed },
  });
}

export async function modelDeleteTodos(id: number) {
  return await prisma.todo.delete({
    where: { id: id },
  });
}
