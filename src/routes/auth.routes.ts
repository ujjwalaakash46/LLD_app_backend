import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authGuard } from '../middleware/auth.guard';

const router = Router();
const authController = new AuthController();

router.get('/profile', authGuard, authController.getProfile);


export default router;
