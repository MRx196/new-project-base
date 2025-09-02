import { Member } from '../models/member';
import { Attendance } from '../models/attendance';
import * as XLSX from 'xlsx';

export const exportMembersToExcel = async (members: Member[]) => {
    const worksheet = XLSX.utils.json_to_sheet(members);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Members');
    
    const fileName = 'members_data.xlsx';
    XLSX.writeFile(workbook, fileName);
};

export const exportAttendanceToExcel = async (attendanceRecords: Attendance[]) => {
    const worksheet = XLSX.utils.json_to_sheet(attendanceRecords);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Attendance');
    
    const fileName = 'attendance_data.xlsx';
    XLSX.writeFile(workbook, fileName);
};