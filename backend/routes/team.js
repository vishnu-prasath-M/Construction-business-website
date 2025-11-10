import express from 'express';
import Team from '../models/Team.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Get all team members
router.get('/', async (req, res, next) => {
  try {
    const team = await Team.find().sort({ createdAt: -1 });
    res.json({ success: true, data: team });
  } catch (error) {
    next(error);
  }
});

// Get single team member
router.get('/:id', async (req, res, next) => {
  try {
    const member = await Team.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Team member not found' });
    }
    res.json({ success: true, data: member });
  } catch (error) {
    next(error);
  }
});

// Create team member (protected)
router.post('/', protect, async (req, res, next) => {
  try {
    const member = await Team.create(req.body);
    res.status(201).json({ success: true, data: member });
  } catch (error) {
    next(error);
  }
});

// Update team member (protected)
router.put('/:id', protect, async (req, res, next) => {
  try {
    const member = await Team.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!member) {
      return res.status(404).json({ success: false, message: 'Team member not found' });
    }
    res.json({ success: true, data: member });
  } catch (error) {
    next(error);
  }
});

// Delete team member (protected)
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const member = await Team.findByIdAndDelete(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Team member not found' });
    }
    res.json({ success: true, message: 'Team member deleted successfully' });
  } catch (error) {
    next(error);
  }
});

export default router;

