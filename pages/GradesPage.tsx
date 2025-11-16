
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { GRADES_DATA, STUDENTS } from '../constants';

const GradesPage: React.FC<{ user: User }> = ({ user }) => {
  if (user.role === UserRole.Teacher) {
    return <TeacherGradesView />;
  }
  return <StudentParentGradesView user={user} />;
};

const TeacherGradesView: React.FC = () => {
    const [selectedClass, setSelectedClass] = useState('8A');
    const classStudents = STUDENTS.filter(s => s.class === selectedClass);
    
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Enter Grades</h2>
            <div className="flex items-center space-x-4 mb-6">
                <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)} className="p-2 border border-gray-300 rounded-lg">
                    <option value="8A">Class 8A</option>
                    <option value="7B">Class 7B</option>
                </select>
                <select className="p-2 border border-gray-300 rounded-lg">
                    <option>Mid-Term Exam</option>
                    <option>Final Exam</option>
                </select>
                 <select className="p-2 border border-gray-300 rounded-lg">
                    <option>Mathematics</option>
                    <option>Science</option>
                </select>
            </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 font-semibold text-gray-600">Student Name</th>
                            <th className="p-3 font-semibold text-gray-600">Score</th>
                            <th className="p-3 font-semibold text-gray-600">Max Score</th>
                        </tr>
                    </thead>
                    <tbody>
                        {classStudents.map(student => (
                            <tr key={student.id} className="border-b">
                                <td className="p-3">{student.name}</td>
                                <td className="p-2"><input type="number" className="p-1 border border-gray-300 rounded-lg w-24" /></td>
                                <td className="p-2"><input type="number" defaultValue="100" className="p-1 border border-gray-300 rounded-lg w-24" /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <button className="mt-6 w-full sm:w-auto bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors">
                Save Grades
            </button>
        </div>
    );
};

const StudentParentGradesView: React.FC<{ user: User }> = ({ user }) => {
    const studentId = user.role === UserRole.Student ? user.relatedId : 's01';
    const grades = GRADES_DATA[studentId];

    const getGradeColor = (score: number) => {
        if (score >= 85) return 'text-green-600';
        if (score >= 70) return 'text-blue-600';
        if (score >= 60) return 'text-yellow-600';
        return 'text-red-600';
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Grade Report</h2>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 font-semibold text-gray-600">Subject</th>
                            <th className="p-3 font-semibold text-gray-600">Exam</th>
                            <th className="p-3 font-semibold text-gray-600 text-right">Score</th>
                        </tr>
                    </thead>
                    <tbody>
                        {grades.map((grade, index) => (
                            <tr key={index} className="border-b">
                                <td className="p-3 font-medium">{grade.subject}</td>
                                <td className="p-3 text-gray-600">{grade.exam}</td>
                                <td className="p-3 text-right">
                                    <span className={`font-bold text-lg ${getGradeColor(grade.score)}`}>{grade.score}</span>
                                    <span className="text-gray-500 text-sm"> / {grade.maxScore}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default GradesPage;
