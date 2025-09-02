import { Router } from 'express';
import { login, register } from '../controllers/authController';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();

// User login route
router.post('/login', login);

// User registration route
router.post('/register', authenticate, register);

export default router;