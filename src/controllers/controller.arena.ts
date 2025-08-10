import { NextFunction, Request, Response } from 'express';
import {
  modelGetArenas,
  modelAddArena,
  modelEditArena,
  modelDeleteArena,
  modelGetArenaBouts,
  modelAddArenaBout,
  modelEditArenaBout,
  modelDeleteArenaBout,
} from '../models/model.arena';

// ===== Arena =====
export const getArenas = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const arenas = await modelGetArenas();
    res.json(arenas);
  } catch (error) {
    next(error);
  }
};

export const addArena = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const arena = await modelAddArena(req);
    res.json(arena);
  } catch (error) {
    next(error);
  }
};

export const editArena = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const arena = await modelEditArena(Number(req.params.id), req);
    res.json(arena);
  } catch (error) {
    next(error);
  }
};

export const deleteArena = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const arena = await modelDeleteArena(Number(req.params.id));
    res.json(arena);
  } catch (error) {
    next(error);
  }
};

// ===== Arena Bout =====
export const getArenaBouts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bouts = await modelGetArenaBouts(Number(req.params.arenaId));
    res.json(bouts);
  } catch (error) {
    next(error);
  }
};

export const addArenaBout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bout = await modelAddArenaBout(req);
    res.json(bout);
  } catch (error) {
    next(error);
  }
};

export const editArenaBout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bout = await modelEditArenaBout(Number(req.params.id), req);
    res.json(bout);
  } catch (error) {
    next(error);
  }
};

export const deleteArenaBout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bout = await modelDeleteArenaBout(Number(req.params.id));
    res.json(bout);
  } catch (error) {
    next(error);
  }
};
