export interface User {
    id: string;
    username: string;
    password: string;
    role: 'admin' | 'user';
}

export interface Member {
    id: string;
    fullName: string;
    dateOfBirth: Date;
    age: number;
    location: string;
    churchGroupId: string;
    pictureUrl?: string;
}

export interface Attendance {
    id: string;
    memberId: string;
    date: Date;
    status: 'present' | 'absent';
}

export interface ChurchGroup {
    id: string;
    name: string;
    description?: string;
}

export interface CustomReportFilters {
    startDate: Date;
    endDate: Date;
    frequency: 'weekly' | 'monthly';
}