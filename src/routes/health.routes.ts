import { Router } from 'express';
import * as healthController from '../controllers/health.controller';

const router = Router();

/**
 * @route   GET /health
 * @desc    Health check endpoint
 * @access  Public
 */
router.get('/', healthController.healthCheck);

export default router;
