import express from 'express';
import {
  getArenas,
  addArena,
  editArena,
  deleteArena,
  getArenaBouts,
  addArenaBout,
  editArenaBout,
  deleteArenaBout,
} from '../controllers/controller.arena';
import { middlewareJwtAuthenticator } from '../middleware/middleware.jwt-authenticator';

const routerArena = express.Router();

// Arena routes
routerArena.get('/arena', getArenas);
routerArena.post('/add-arena', addArena);
routerArena.put('/edit-arena/:id', middlewareJwtAuthenticator, editArena);
routerArena.delete('/delete-arena/:id', middlewareJwtAuthenticator, deleteArena);

// Arena Bout routes
routerArena.get('/arena/:arenaId/bouts', getArenaBouts);
routerArena.post('/arena/:arenaId/add-bout', addArenaBout);
routerArena.put('/edit-bout/:id', middlewareJwtAuthenticator, editArenaBout);
routerArena.delete('/delete-bout/:id', middlewareJwtAuthenticator, deleteArenaBout);

export default routerArena;
