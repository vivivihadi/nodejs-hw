
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import {errors} from 'celebrate';
import { logger } from './middleware/logger.js';
import { connectMongoDB } from './db/connectMongoDB.js';
import cookieParser from 'cookie-parser';
import { errorHandler } from './middleware/errorHandler.js';
import {notFoundHandler} from './middleware/notFoundHandler.js';
import notesRoutes from './routes/notesRoutes.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;


app.use(logger);
app.use(cors({ origin: '*' }));

  //додає хедери безпеки

//req.body
app.use(express.json());
//add cookie parser middleware
app.use(cookieParser());

app.use((req, res, next) => {
  console.log("Request: ", req.method, req.url);
  next();
});

app.use((req, res, next) => {
  console.log("Time: ", new Date().toLocaleTimeString());
  next();
});



//були маршрути
app.use(authRoutes);
app.use(notesRoutes);
app.use(userRoutes);
app.use(notFoundHandler);

app.use(errors()); // Celebrate error handler

app.use(errorHandler); // Custom error handler


await connectMongoDB();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
