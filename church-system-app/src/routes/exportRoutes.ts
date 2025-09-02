import { Router } from 'express';
import { ExportController } from '../controllers/exportController';

const router = Router();
const exportController = new ExportController();

// Route to export all members
router.get('/members', exportController.exportMembers);

// Route to export attendance records
router.get('/attendance', exportController.exportAttendance);

export default router;