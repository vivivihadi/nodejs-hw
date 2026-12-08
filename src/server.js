
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import pino from 'pino-http';
import { connectMongoDB } from './db/connectMongoDB.js';

import { errorHandler } from './middlewares/errorHandler.js';
import {notFoundHandler} from './middlewares/notFoundHandler.js';
import notesRoutes from './routes/notesRoutes.js';


const spec = JSON.parse(
  await readFile(new URL('../docs/openapi.json', import.meta.url), 'utf-8'),
);
const app = express();



app.use(cors({ origin: '*' }));

  //додає хедери безпеки
app.use(helmet());
//req.body
app.use(express.json());


app.use((req, res, next) => {
  console.log("Request: ", req.method, req.url);
  next();
});

app.use((req, res, next) => {
  console.log("Time: ", new Date().toLocaleTimeString());
  next();
});

app.get('/test-error', () => {
  throw new Error('Simulated server error');
});
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(spec));
//були маршрути

app.use(notesRoutes);

app.use(notFoundHandler);

app.use(errorHandler);


await connectMongoDB();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
