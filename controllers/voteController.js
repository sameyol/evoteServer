// server/controllers/voteController.js
import Candidate from '../models/Candidate.js';
import User from '../models/User.js';

export const getCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.json(candidates);
  } catch (err) {
    res.status(500).json({ msg: 'Failed to fetch candidates' });
  }
};

export const addCandidate = async (req, res) => {
  const { name, position, party } = req.body;

  try {
    const candidate = await Candidate.create({ name, position, party });
    res.status(201).json(candidate);
  } catch (err) {
    res.status(500).json({ msg: 'Failed to add candidate' });
  }
};

export const castVote = async (req, res) => {
  const userId = req.user.id;
  const { candidateId } = req.body;

  try {
    const user = await User.findById(userId);
    if (user.hasVoted) {
      return res.status(403).json({ msg: 'You have already voted' });
    }

    const candidate = await Candidate.findById(candidateId);
    if (!candidate) {
      return res.status(404).json({ msg: 'Candidate not found' });
    }

    candidate.voteCount += 1;
    await candidate.save();

    user.hasVoted = true;
    await user.save();

    res.json({ msg: 'Vote cast successfully' });
  } catch (err) {
    res.status(500).json({ msg: 'Failed to cast vote' });
  }
};

export const getResults = async (req, res) => {
  try {
    const results = await Candidate.find().sort({ voteCount: -1 });
    res.json(results);
  } catch (err) {
    res.status(500).json({ msg: 'Failed to fetch results' });
  }
};
