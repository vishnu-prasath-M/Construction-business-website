import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getTeam,
  getTeamMemberById,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember
} from '../controllers/teamController.js';

const router = express.Router();

// Get all team members
router.get('/', getTeam);

// Get single team member
router.get('/:id', getTeamMemberById);

// Create team member (protected)
router.post('/', protect, createTeamMember);

// Update team member (protected)
router.put('/:id', protect, updateTeamMember);

// Delete team member (protected)
router.delete('/:id', protect, deleteTeamMember);

export default router;


