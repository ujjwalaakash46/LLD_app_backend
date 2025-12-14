import { Router } from 'express';
import { QuizController } from '../controllers/quiz.controller';

const router = Router();
const quizController = new QuizController();

router.get('/:topicid', quizController.fetchQuestions);

export default router;
