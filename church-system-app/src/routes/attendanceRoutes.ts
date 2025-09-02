import { Router } from 'express';
import AttendanceController from '../controllers/attendanceController';
import { authenticateAdmin, authenticateUser } from '../middleware/authMiddleware';

const router = Router();
const attendanceController = new AttendanceController();

// Route to mark attendance
router.post('/mark', authenticateUser, attendanceController.markAttendance);

// Route to get attendance records
router.get('/records', authenticateUser, attendanceController.getAttendanceRecords);

export default router;