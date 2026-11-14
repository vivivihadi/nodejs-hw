
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import pino from 'pino-http';


const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(
  pino({
    level: 'info',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'HH:MM:ss',
        ignore: 'pid,hostname',
        messageFormat: '{req.method} {req.url} {res.statusCode} - {responseTime}ms',
        hideObject: true,
      },
    },
  }),
  );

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

//GET /notes
app.get('/notes', (req, res) => {
  res.status(200).json({ message: 'Retrieved all notes' });
});
//GET /notes/:noteId
app.get('/notes/:noteId', (req, res) => {
  const { noteId } = req.params;
  res.status(200).json({ message: `Retrieved note with ID: ${noteId}` });
});



app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message });
});




app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
