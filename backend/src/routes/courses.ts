import { Router } from 'express';
import {
  getCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  getCourseStats,
  enrollInCourse,
} from '@/controllers/courseController';
import { authenticate, authorize } from '@/middleware/auth';
import { validate, schemas } from '@/utils/validation';

const router = Router();

// Public routes
router.get('/', getCourses);
router.get('/:id', getCourse);

// Protected routes
router.use(authenticate);

// Student routes
router.post('/:id/enroll', enrollInCourse);

// Admin/Editor routes
router.post('/', authorize('ADMIN', 'EDITOR'), validate(schemas.createCourse), createCourse);
router.put('/:id', authorize('ADMIN', 'EDITOR'), updateCourse);
router.delete('/:id', authorize('ADMIN'), deleteCourse);
router.get('/:id/stats', authorize('ADMIN', 'EDITOR'), getCourseStats);

export default router;