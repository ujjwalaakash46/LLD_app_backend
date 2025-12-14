import { Router } from 'express';
import { authGuard } from '../middleware/auth.guard';
import { CodeController } from '../controllers/code-execute.controller';

const router = Router();
const codeController = new CodeController();

router.post('/execute', authGuard, codeController.executeCode);


export default router;
