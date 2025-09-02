import { Request, Response } from 'express';
import Attendance from '../models/attendance';

class AttendanceController {
    // Method to mark attendance
    public async markAttendance(req: Request, res: Response): Promise<void> {
        try {
            const { memberId, date } = req.body;
            const attendanceRecord = new Attendance({ memberId, date });
            await attendanceRecord.save();
            res.status(201).json({ message: 'Attendance marked successfully', attendanceRecord });
        } catch (error) {
            res.status(500).json({ message: 'Error marking attendance', error });
        }
    }

    // Method to retrieve attendance records
    public async getAttendanceRecords(req: Request, res: Response): Promise<void> {
        try {
            const records = await Attendance.find().populate('memberId');
            res.status(200).json(records);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving attendance records', error });
        }
    }
}

export default new AttendanceController();