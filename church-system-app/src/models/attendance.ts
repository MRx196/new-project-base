import { Schema, model, Document } from 'mongoose';

interface IAttendance extends Document {
    memberId: string;
    date: Date;
    status: 'present' | 'absent' | 'late';
}

const attendanceSchema = new Schema<IAttendance>({
    memberId: { type: String, required: true },
    date: { type: Date, required: true },
    status: { type: String, enum: ['present', 'absent', 'late'], required: true }
}, {
    timestamps: true
});

const Attendance = model<IAttendance>('Attendance', attendanceSchema);

export default Attendance;