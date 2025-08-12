// server/routes/authRoutes.js
import express from 'express';
import { register, login, checkVoterCard } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/check-voter-card', checkVoterCard);

export default router;
