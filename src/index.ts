import express from 'express';
import dotenv from 'dotenv';
import http from 'http';
import cors from 'cors';
import compression from 'compression';
import bodyParser from 'body-parser';
import cookieparser from 'cookie-parser';
import authRoutes from './routes/auth.routes';
import codeRoutes from './routes/code.routes';
import { authGuard } from './middleware/auth.guard';
import designRoutes from './routes/design.routes';
import questionRuotes from './routes/question.routes';
import chatRoutes from './routes/chat.routes';
import quizRoutes from './routes/quiz.routes';

dotenv.config();

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(compression());
app.use(bodyParser.json());
app.use(cookieparser());

// Routes
app.use('/test', authRoutes);
app.use('/code', codeRoutes);
app.use('/design', designRoutes);
app.use('/question', questionRuotes);
app.use('/chat', chatRoutes);
app.use('/quiz', quizRoutes);

const server = http.createServer(app);

const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});