import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService
} from '../controllers/serviceController.js';

const router = express.Router();

// Get all services (public)
router.get('/', getServices);

// Get single service (public)
router.get('/:id', getServiceById);

// Create service (protected)
router.post('/', protect, createService);

// Update service (protected)
router.put('/:id', protect, updateService);

// Delete service (protected)
router.delete('/:id', protect, deleteService);

export default router;


