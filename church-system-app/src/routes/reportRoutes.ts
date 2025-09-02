import { Router } from 'express';
import { ReportController } from '../controllers/reportController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const reportController = new ReportController();

// Route for generating custom reports
router.get('/custom', authMiddleware, reportController.generateCustomReport);

export default router;