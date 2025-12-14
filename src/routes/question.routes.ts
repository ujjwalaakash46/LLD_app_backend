import { Router } from 'express';
import { authGuard } from '../middleware/auth.guard';
import { QuestionController } from '../controllers/question.controller';

const router = Router();
const questionController = new QuestionController();

router.get('', questionController.fetchQuestions);
router.get('/:questionid', questionController.fetchQuestion);
router.get('/section/:questionid', questionController.fetchQuestionSection);
router.get('/answer/:questionid', questionController.fetchAnswer);

export default router;
