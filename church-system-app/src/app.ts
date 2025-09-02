import express from 'express';
import bodyParser from 'body-parser';
import session from 'express-session';
import { authRoutes } from './routes/authRoutes';
import { memberRoutes } from './routes/memberRoutes';
import { attendanceRoutes } from './routes/attendanceRoutes';
import { reportRoutes } from './routes/reportRoutes';
import { exportRoutes } from './routes/exportRoutes';
import { authMiddleware } from './middleware/authMiddleware';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: true,
}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/members', authMiddleware, memberRoutes);
app.use('/api/attendance', authMiddleware, attendanceRoutes);
app.use('/api/reports', authMiddleware, reportRoutes);
app.use('/api/export', authMiddleware, exportRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});