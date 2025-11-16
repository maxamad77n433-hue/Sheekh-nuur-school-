
import React from 'react';
import { User, UserRole } from '../types';
import { ASSIGNMENTS_DATA } from '../constants';
import { Icons } from '../components/icons';

const AssignmentsPage: React.FC<{ user: User }> = ({ user }) => {
  if (user.role === UserRole.Teacher) {
    return <TeacherAssignmentsView />;
  }
  return <StudentParentAssignmentsView />;
};

const TeacherAssignmentsView: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center"><Icons.upload className="w-5 h-5 mr-2 text-blue-500"/>Upload New Assignment</h3>
        <form className="space-y-4">
          <input type="text" placeholder="Assignment Title" className="w-full p-2 border border-gray-300 rounded-lg" />
          <select className="w-full p-2 border border-gray-300 rounded-lg">
            <option>Select Subject</option>
            <option>Mathematics</option>
            <option>Science</option>
          </select>
          <input type="date" className="w-full p-2 border border-gray-300 rounded-lg" />
          <input type="file" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
          <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
            Upload
          </button>
        </form>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Uploaded Assignments</h3>
        <AssignmentList />
      </div>
    </div>
  );
};

const StudentParentAssignmentsView: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Homework & Assignments</h2>
      <AssignmentList />
    </div>
  );
};

const AssignmentList: React.FC = () => (
    <ul className="space-y-3">
        {ASSIGNMENTS_DATA.map(assignment => (
            <li key={assignment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div>
                    <p className="font-semibold text-gray-800">{assignment.title}</p>
                    <p className="text-sm text-gray-500">{assignment.subject} - Due: {assignment.dueDate}</p>
                </div>
                <a href={assignment.fileUrl} download className="p-2 text-blue-600 hover:bg-blue-100 rounded-full transition-colors">
                    <Icons.download className="w-5 h-5"/>
                </a>
            </li>
        ))}
    </ul>
);

export default AssignmentsPage;
