import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  createInquiry,
  getInquiries,
  getInquiryById,
  updateInquiry,
  deleteInquiry
} from '../controllers/inquiryController.js';

const router = express.Router();

// Create inquiry (public)
router.post('/', createInquiry);

// Get all inquiries (protected)
router.get('/', protect, getInquiries);

// Get single inquiry (protected)
router.get('/:id', protect, getInquiryById);

// Update inquiry status (protected)
router.put('/:id', protect, updateInquiry);

// Delete inquiry (protected)
router.delete('/:id', protect, deleteInquiry);

export default router;


