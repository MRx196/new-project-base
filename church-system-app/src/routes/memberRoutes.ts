import { Router } from 'express';
import { MemberController } from '../controllers/memberController';
import { authMiddleware } from '../middleware/authMiddleware';
import { uploadMiddleware } from '../middleware/uploadMiddleware';

const router = Router();
const memberController = new MemberController();

// Route to add a member
router.post('/members', authMiddleware, uploadMiddleware.single('picture'), memberController.addMember);

// Route to view all members
router.get('/members', authMiddleware, memberController.viewMembers);

export default router;