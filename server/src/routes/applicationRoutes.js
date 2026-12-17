import express from 'express';
import {
  getApplications,
  getApplicationStats,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
} from '../controllers/applicationController.js';
import {
  validateApplication,
  validateObjectId,
} from '../middleware/validateApplication.js';

const router = express.Router();

// IMPORTANT: Define /stats BEFORE /:id so Express does not treat "stats" as an ID
router.get('/stats', getApplicationStats);

router
  .route('/')
  .get(getApplications)
  .post(validateApplication, createApplication);

router
  .route('/:id')
  .all(validateObjectId)
  .get(getApplicationById)
  .put(validateApplication, updateApplication)
  .delete(deleteApplication);

export default router;
