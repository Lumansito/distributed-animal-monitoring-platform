import express from 'express';
import lecturaRoutes from './modules/lectura/lectura.routes.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/lecturas', lecturaRoutes);

export default app;