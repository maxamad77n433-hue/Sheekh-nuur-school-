
import { UserRole, User, Student, Teacher, Parent, Attendance, Grade, Assignment, Fee, Announcement, TimetableEntry } from './types';

export const USERS: Record<UserRole, User> = {
  [UserRole.Admin]: { id: 'admin01', name: 'Admin User', role: UserRole.Admin, avatarUrl: 'https://picsum.photos/seed/admin/100/100', relatedId: 'admin01' },
  [UserRole.Teacher]: { id: 'teacher01', name: 'Ms. Fatima Ahmed', role: UserRole.Teacher, avatarUrl: 'https://picsum.photos/seed/teacher/100/100', relatedId: 't01' },
  [UserRole.Student]: { id: 'student01', name: 'Ali Omar', role: UserRole.Student, avatarUrl: 'https://picsum.photos/seed/student/100/100', relatedId: 's01' },
  [UserRole.Parent]: { id: 'parent01', name: 'Omar Hassan', role: UserRole.Parent, avatarUrl: 'https://picsum.photos/seed/parent/100/100', relatedId: 'p01' },
};

export const STUDENTS: Student[] = [
  { id: 's01', name: 'Ali Omar', grade: 8, class: '8A', parentId: 'p01' },
  { id: 's02', name: 'Aisha Yusuf', grade: 8, class: '8A', parentId: 'p02' },
  { id: 's03', name: 'Hassan Mohamed', grade: 7, class: '7B', parentId: 'p03' },
];

export const TEACHERS: Teacher[] = [
  { id: 't01', name: 'Ms. Fatima Ahmed', subject: 'Mathematics' },
  { id: 't02', name: 'Mr. Ibrahim Ali', subject: 'Science' },
];

export const PARENTS: Parent[] = [
  { id: 'p01', name: 'Omar Hassan', childId: 's01' },
];

export const ATTENDANCE_DATA: Record<string, Attendance[]> = {
  's01': [
    { date: '2024-07-22', status: 'Present' },
    { date: '2024-07-21', status: 'Present' },
    { date: '2024-07-20', status: 'Absent' },
    { date: '2024-07-19', status: 'Present' },
    { date: '2024-07-18', status: 'Late' },
  ]
};

export const GRADES_DATA: Record<string, Grade[]> = {
  's01': [
    { subject: 'Mathematics', score: 88, maxScore: 100, exam: 'Mid-Term' },
    { subject: 'Science', score: 92, maxScore: 100, exam: 'Mid-Term' },
    { subject: 'English', score: 78, maxScore: 100, exam: 'Mid-Term' },
    { subject: 'History', score: 85, maxScore: 100, exam: 'Mid-Term' },
  ]
};

export const ASSIGNMENTS_DATA: Assignment[] = [
  { id: 'assign01', title: 'Algebra Chapter 5', subject: 'Mathematics', dueDate: '2024-07-30', fileUrl: '#' },
  { id: 'assign02', title: 'Photosynthesis Report', subject: 'Science', dueDate: '2024-08-02', fileUrl: '#' },
  { id: 'assign03', title: 'Shakespeare Essay', subject: 'English', dueDate: '2024-08-05', fileUrl: '#' },
];

export const FEES_DATA: Record<string, Fee[]> = {
  's01': [
    { id: 'fee01', term: 'Term 1', total: 500, paid: 500, dueDate: '2024-04-15' },
    { id: 'fee02', term: 'Term 2', total: 500, paid: 250, dueDate: '2024-08-15' },
  ]
};

export const ANNOUNCEMENTS_DATA: Announcement[] = [
  { id: 'ann01', title: 'Parent-Teacher Meeting', content: 'The quarterly Parent-Teacher meeting will be held on August 10th, 2024. Please book your slots.', author: 'Admin', date: '2024-07-20' },
  { id: 'ann02', title: 'School Sports Day', content: 'Sports Day is scheduled for September 5th. All students are requested to participate.', author: 'Admin', date: '2024-07-18' },
];

export const TIMETABLE_DATA: Record<string, TimetableEntry[]> = {
  's01': [
    { day: 'Monday', periods: [{time: '08:00-09:00', subject: 'Mathematics'}, {time: '09:00-10:00', subject: 'Science'}]},
    { day: 'Tuesday', periods: [{time: '08:00-09:00', subject: 'English'}, {time: '09:00-10:00', subject: 'History'}]},
    { day: 'Wednesday', periods: [{time: '08:00-09:00', subject: 'Mathematics'}, {time: '09:00-10:00', subject: 'Science'}]},
    { day: 'Thursday', periods: [{time: '08:00-09:00', subject: 'English'}, {time: '09:00-10:00', subject: 'Art'}]},
    { day: 'Friday', periods: [{time: '08:00-09:00', subject: 'Physical Ed.'}, {time: '09:00-10:00', subject: 'History'}]},
  ],
  't01': [ // For Ms. Fatima Ahmed (Mathematics)
     { day: 'Monday', periods: [{time: '08:00-09:00', subject: 'Grade 8A Maths'}, {time: '10:00-11:00', subject: 'Grade 7B Maths'}]},
     { day: 'Tuesday', periods: [{time: '09:00-10:00', subject: 'Grade 8A Maths'}]},
     { day: 'Wednesday', periods: [{time: '08:00-09:00', subject: 'Grade 8A Maths'}, {time: '11:00-12:00', subject: 'Grade 7B Maths'}]},
  ]
};
