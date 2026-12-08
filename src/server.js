
import express from 'express';
import cors from 'cors';
import 'dotenv/config';

import helmet from 'helmet';
import { connectMongoDB } from './db/connectMongoDB.js';

import { errorHandler } from './middleware/errorHandler.js';
import {notFoundHandler} from './middleware/notFoundHandler.js';
import notesRoutes from './routes/notesRoutes.js';



const app = express();
const PORT = process.env.PORT || 3000;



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

//були маршрути

app.use(notesRoutes);

app.use(notFoundHandler);

app.use(errorHandler);


await connectMongoDB();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
