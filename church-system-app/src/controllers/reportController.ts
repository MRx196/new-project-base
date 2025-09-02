import { Request, Response } from 'express';
import { Member } from '../models/member';
import { Attendance } from '../models/attendance';

export class ReportController {
    // Generate custom reports based on filters
    public async generateReport(req: Request, res: Response): Promise<void> {
        const { filterType, startDate, endDate } = req.body;

        try {
            let reportData;

            if (filterType === 'weekly') {
                reportData = await this.getWeeklyReport(startDate, endDate);
            } else if (filterType === 'monthly') {
                reportData = await this.getMonthlyReport(startDate, endDate);
            } else {
                res.status(400).json({ message: 'Invalid filter type' });
                return;
            }

            res.status(200).json(reportData);
        } catch (error) {
            res.status(500).json({ message: 'Error generating report', error });
        }
    }

    private async getWeeklyReport(startDate: string, endDate: string): Promise<any> {
        // Logic to fetch weekly report data
        const attendanceRecords = await Attendance.find({
            date: { $gte: new Date(startDate), $lte: new Date(endDate) }
        });

        return this.formatReportData(attendanceRecords);
    }

    private async getMonthlyReport(startDate: string, endDate: string): Promise<any> {
        // Logic to fetch monthly report data
        const attendanceRecords = await Attendance.find({
            date: { $gte: new Date(startDate), $lte: new Date(endDate) }
        });

        return this.formatReportData(attendanceRecords);
    }

    private formatReportData(attendanceRecords: any[]): any {
        // Format the attendance records for the report
        return attendanceRecords.map(record => ({
            memberId: record.memberId,
            date: record.date,
            status: record.status
        }));
    }
}