import { Request } from 'express';
import prisma from '../models/model.prismaClient';

// ===== Arena =====
export async function modelGetArenas() {
  return await prisma.arena.findMany({
    include: { bouts: true },
  });
}

export async function modelAddArena(req: Request) {
  return await prisma.arena.create({
    data: { arenaName: req.body.arenaName },
  });
}

export async function modelEditArena(id: number, req: Request) {
  return await prisma.arena.update({
    where: { id },
    data: { arenaName: req.body.arenaName },
  });
}

export async function modelDeleteArena(id: number) {
  return await prisma.arena.delete({
    where: { id },
  });
}

// ===== Arena Bout =====
export async function modelGetArenaBouts(arenaId: number) {
  return await prisma.arenaBout.findMany({
    where: { arenaId },
  });
}

export async function modelAddArenaBout(req: Request) {
  return await prisma.arenaBout.create({
    data: {
      boutNumber: req.body.boutNumber,
      maxBoutNumber: req.body.maxBoutNumber,
      arenaId: req.body.arenaId,
      arenaBoutName: req.body.arenaBoutName,
    },
  });
}

export async function modelEditArenaBout(id: number, req: Request) {
  return await prisma.arenaBout.update({
    where: { id },
    data: {
      boutNumber: req.body.boutNumber,
      maxBoutNumber: req.body.maxBoutNumber,
    },
  });
}

export async function modelDeleteArenaBout(id: number) {
  return await prisma.arenaBout.delete({
    where: { id },
  });
}
