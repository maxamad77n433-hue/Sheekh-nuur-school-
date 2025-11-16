
export enum UserRole {
  Admin = 'Admin',
  Teacher = 'Teacher',
  Student = 'Student',
  Parent = 'Parent',
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatarUrl: string;
  relatedId: string; // e.g., studentId, teacherId
}

export interface Student {
  id: string;
  name: string;
  grade: number;
  class: string;
  parentId: string;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
}

export interface Parent {
  id: string;
  name: string;
  childId: string;
}

export interface Attendance {
  date: string;
  status: 'Present' | 'Absent' | 'Late';
}

export interface Grade {
  subject: string;
  score: number;
  maxScore: number;
  exam: string;
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  fileUrl: string;
}

export interface Fee {
  id: string;
  term: string;
  total: number;
  paid: number;
  dueDate: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
}

export interface TimetableEntry {
  day: string;
  periods: { time: string; subject: string }[];
}
