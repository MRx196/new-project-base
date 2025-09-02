import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/user';

const authMiddleware = (role: 'admin' | 'user') => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const token = req.headers['authorization']?.split(' ')[1];

        if (!token) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        try {
            const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret');
            const user = await User.findById(decoded.id);

            if (!user) {
                return res.status(401).json({ message: 'Unauthorized' });
            }

            if (role === 'admin' && user.role !== 'admin') {
                return res.status(403).json({ message: 'Forbidden' });
            }

            req.user = user;
            next();
        } catch (error) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
    };
};

export default authMiddleware;