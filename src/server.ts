import { PrismaClient } from '@prisma/client';
import cors from 'cors';
import express from 'express';
import { httpErrorHandler } from './middleware/middleware.errorHandler';
import routerAuthenticate from './routes/route.authenticate';
import routerTodo from './routes/route.todo';
import helmet from 'helmet';
import routerArena from './routes/route.arena';

const prisma = new PrismaClient();
const app = express();
app.use(helmet());
app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());
app.use('/', routerTodo);
app.use('/', routerArena);
app.use('/', routerAuthenticate);
app.use(httpErrorHandler); // Error handler on last

// @ SCAFFOLD REST API

// app.get('/todo', async (req, res) => {
//   try {
//     const todos = await prisma.todo.findMany();
//     res.json(todos);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: 'Failed to fetch todos' });
//   }
// });

// app.post('/add-todo', async (req, res) => {
//   try {
//     const todo = await prisma.todo.create({
//       data: { title: req.body.title },
//     });
//     res.json(todo);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: 'Something went wrong' });
//   }
// });

// app.put('/edit-todo/:id', async (req, res) => {
//   try {
//     const todo = await prisma.todo.update({
//       where: { id: Number(req.params.id) },
//       data: { completed: req.body.completed },
//     });
//     res.json(todo);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: 'Something went wrong' });
//   }
// });

// app.delete('/delete-todo/:id', async (req, res) => {
//   try {
//     const todo = await prisma.todo.delete({
//       where: { id: Number(req.params.id) },
//     });
//     res.json(todo);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: 'Something went wrong' });
//   }
// });

// END OF SCAFFOLD REST API

app.listen(3000, () => {
  console.log('App is listening on http://localhost:3000');
});
