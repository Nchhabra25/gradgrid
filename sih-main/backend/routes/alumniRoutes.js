import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getPublicProfile, getMyProfile, updateProfile } from '../controllers/profileController.js';
import { getEvents, getEventById, rsvpEvent } from '../controllers/eventController.js';

const router = express.Router();

// Debug middleware for alumni routes
router.use((req, res, next) => {
  console.log(`Alumni route: ${req.method} ${req.path}`);
  next();
});

// Profile routes
router.get('/profile', protect, getMyProfile);           // Get current user's profile
router.put('/profile', protect, updateProfile);          // Update current user's profile
router.get('/profile/:id', getPublicProfile);            // Get public profile by ID

// Event routes
router.get('/events', protect, getEvents);               // Get all events
router.get('/events/:id', protect, getEventById);        // Get single event
router.post('/events/:id/rsvp', protect, rsvpEvent);     // RSVP to event

export default router;
