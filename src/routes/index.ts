import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import healthRoutes from './health.routes';

const router = Router();

// Health check (no version prefix)
router.use('/health', healthRoutes);

// API routes with version prefix
router.use('/auth', authRoutes);
router.use('/users', userRoutes);

export default router;
