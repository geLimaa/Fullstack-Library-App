import booksRoute from './routes/books.js';
import logger from './middlewares/logger.js';
import cors from 'cors';

import express  from "express";
const app = express();
const PORT = 5071;

app.get('/', (req, res) => {
  res.send('Welcome to our library, want to see our gallery?');
});

app.use(logger);
app.use(express.json());
app.use(cors());
app.use(booksRoute);

app.listen(PORT, () => {
  console.log(`Server started successfully on port ${PORT}`);
});