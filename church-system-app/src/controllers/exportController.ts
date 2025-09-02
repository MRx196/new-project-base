import { Request, Response } from 'express';
import { Member } from '../models/member';
import { Attendance } from '../models/attendance';
import { exportToCSV } from '../utils/exportUtils';

export class ExportController {
    public async exportMembers(req: Request, res: Response): Promise<void> {
        try {
            const members = await Member.find();
            const csvData = exportToCSV(members);
            res.header('Content-Type', 'text/csv');
            res.attachment('members.csv');
            res.send(csvData);
        } catch (error) {
            res.status(500).json({ message: 'Error exporting members', error });
        }
    }

    public async exportAttendance(req: Request, res: Response): Promise<void> {
        try {
            const attendanceRecords = await Attendance.find();
            const csvData = exportToCSV(attendanceRecords);
            res.header('Content-Type', 'text/csv');
            res.attachment('attendance.csv');
            res.send(csvData);
        } catch (error) {
            res.status(500).json({ message: 'Error exporting attendance records', error });
        }
    }
}