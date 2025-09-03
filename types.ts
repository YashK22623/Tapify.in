export enum UserRole {
  Admin = 'ADMIN',
  Teacher = 'TEACHER',
  Student = 'STUDENT',
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
}

export enum AttendanceStatus {
  Present = 'PRESENT',
  Absent = 'ABSENT',
}

export interface Student {
  id: string;
  name: string;
  rollNumber: string;
}

export interface AttendanceRecord {
  studentId: string;
  studentName: string;
  status: AttendanceStatus;
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  // 'submitted' is now an array to track individual student submissions
  submissions: {
    studentName: string;
    submitted: boolean;
  }[];
}

export interface TimetableEntry {
  day: string;
  periods: { time: string; subject: string; teacher: string }[];
}

export interface Payment {
    id: string;
    description: string;
    amount: number;
    dueDate: string;
    status: 'Paid' | 'Due' | 'Overdue';
}