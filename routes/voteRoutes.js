// server/routes/voteRoutes.js
import express from 'express';
import {
  getCandidates,
  addCandidate,
  castVote,
  getResults
} from '../controllers/voteController.js';

import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/adminMiddleware.js';

const router = express.Router();

// public
router.get('/candidates', getCandidates);
router.get('/results', getResults);

// protected
router.post('/vote', protect, castVote);


// admin only (for now, use protect & check manually)
router.post('/add', protect, adminOnly, addCandidate);

export default router;
