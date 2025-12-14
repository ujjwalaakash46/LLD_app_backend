import express from 'express';
import { handleChat, chatHistory } from '../controllers/chat.controller';

const router = express.Router();

router.post('/', handleChat);
router.post('/history', chatHistory);

export default router;
