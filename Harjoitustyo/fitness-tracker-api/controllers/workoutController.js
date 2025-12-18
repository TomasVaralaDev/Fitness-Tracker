import Workout from '../models/Workout.js';
import { getWeeklySummary, getMonthlySummary } from '../utils/summaryHelper.js';

export const createWorkout = async (req, res, next) => {
  try {
    const { type, duration } = req.body;

    if (!type || !duration) {
      return res.status(400).json({ message: "Laji ja kesto ovat pakollisia kenttiä" });
    }

    const workout = await Workout.create({ ...req.body, user: req.user.id });
    res.status(201).json(workout);
  } catch (error) {
    next(error);
  }
};


export const getWorkouts = async (req, res, next) => {
  try {
    const query = { user: req.user.id };
    if (req.query.type) {
      query.type = req.query.type;
    }
    const workouts = await Workout.find(query);
    res.json(workouts);
  } catch (error) {
    next(error);
  }
};

export const updateWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      return res.status(404).json({ message: 'Workout not found' });
    }

    if (workout.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const updatedWorkout = await Workout.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedWorkout);
  } catch (error) {
    next(error);
  }
};

export const deleteWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      return res.status(404).json({ message: 'Workout not found' });
    }

    if (workout.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await workout.deleteOne();
    res.json({ message: 'Workout removed' });
  } catch (error) {
    next(error);
  }
};

export const getSummary = async (req, res, next) => {
  try {
    const workouts = await Workout.find({ user: req.user.id });

    const weekly = getWeeklySummary(workouts);
    const monthly = getMonthlySummary(workouts);

    res.json({ weekly, monthly });
  } catch (error) {
    next(error);
  }
};
