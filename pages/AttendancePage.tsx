
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { ATTENDANCE_DATA, STUDENTS } from '../constants';
import { Icons } from '../components/icons';

const AttendancePage: React.FC<{ user: User }> = ({ user }) => {
  const isTeacher = user.role === UserRole.Teacher;

  if (isTeacher) {
    return <TeacherAttendanceView />;
  }

  return <StudentParentAttendanceView user={user} />;
};

const TeacherAttendanceView: React.FC = () => {
    const [selectedClass, setSelectedClass] = useState('8A');
    const classStudents = STUDENTS.filter(s => s.class === selectedClass);
    const [attendance, setAttendance] = useState<Record<string, 'Present' | 'Absent' | 'Late'>>(
        classStudents.reduce((acc, student) => ({ ...acc, [student.id]: 'Present' }), {})
    );

    const handleStatusChange = (studentId: string, status: 'Present' | 'Absent' | 'Late') => {
        setAttendance(prev => ({ ...prev, [studentId]: status }));
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Mark Attendance</h2>
            <div className="flex items-center space-x-4 mb-6">
                <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)} className="p-2 border border-gray-300 rounded-lg">
                    <option value="8A">Class 8A</option>
                    <option value="7B">Class 7B</option>
                </select>
                <input type="date" defaultValue={new Date().toISOString().substring(0, 10)} className="p-2 border border-gray-300 rounded-lg" />
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 font-semibold text-gray-600">Student Name</th>
                            <th className="p-3 font-semibold text-gray-600">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {classStudents.map(student => (
                            <tr key={student.id} className="border-b">
                                <td className="p-3">{student.name}</td>
                                <td className="p-3">
                                    <div className="flex space-x-2">
                                        {(['Present', 'Absent', 'Late'] as const).map(status => (
                                            <button 
                                                key={status} 
                                                onClick={() => handleStatusChange(student.id, status)}
                                                className={`px-3 py-1 text-sm font-medium rounded-full transition-colors ${
                                                    attendance[student.id] === status
                                                    ? (status === 'Present' ? 'bg-green-500 text-white' : status === 'Absent' ? 'bg-red-500 text-white' : 'bg-yellow-500 text-white')
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                                }`}
                                            >
                                                {status}
                                            </button>
                                        ))}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <button className="mt-6 w-full sm:w-auto bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors">
                Submit Attendance
            </button>
        </div>
    );
};


const StudentParentAttendanceView: React.FC<{ user: User }> = ({ user }) => {
    const studentId = user.role === UserRole.Student ? user.relatedId : 's01'; // 's01' is mock child id for parent
    const attendanceRecords = ATTENDANCE_DATA[studentId];

    const getStatusColor = (status: 'Present' | 'Absent' | 'Late') => {
        switch (status) {
            case 'Present': return 'bg-green-100 text-green-800';
            case 'Absent': return 'bg-red-100 text-red-800';
            case 'Late': return 'bg-yellow-100 text-yellow-800';
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Attendance History</h2>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 font-semibold text-gray-600">Date</th>
                            <th className="p-3 font-semibold text-gray-600">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {attendanceRecords.map(record => (
                            <tr key={record.date} className="border-b">
                                <td className="p-3">{new Date(record.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
                                <td className="p-3">
                                    <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(record.status)}`}>
                                        {record.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AttendancePage;
