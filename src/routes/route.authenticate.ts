import express from 'express';
import { login, refreshToken } from '../controllers/controller.authenticate';

const routerAuthenticate = express.Router();

routerAuthenticate.post('/login', login);
routerAuthenticate.post('/refresh-token', refreshToken);

export default routerAuthenticate;
