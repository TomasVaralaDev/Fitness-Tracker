import express from 'express';
import { createWorkout, getWorkouts, updateWorkout, deleteWorkout, getSummary } from '../controllers/workoutController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, createWorkout)
  .get(protect, getWorkouts);

router.route('/summary')
  .get(protect, getSummary);

router.route('/:id')
  .put(protect, updateWorkout)
  .delete(protect, deleteWorkout);

export default router;
