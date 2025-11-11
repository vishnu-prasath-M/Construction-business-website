import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getProjects,
  getProjectById,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject
} from '../controllers/projectController.js';

const router = express.Router();

// Get all projects (public)
router.get('/', getProjects);

// Get single project (public)
router.get('/:id', getProjectById);
router.get('/slug/:slug', getProjectBySlug);

// Create project (protected)
router.post('/', protect, createProject);

// Update project (protected)
router.put('/:id', protect, updateProject);

// Delete project (protected)
router.delete('/:id', protect, deleteProject);

export default router;


