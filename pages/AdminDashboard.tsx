
import React from 'react';
import { STUDENTS, TEACHERS, ANNOUNCEMENTS_DATA } from '../constants';
import { Icons } from '../components/icons';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ElementType }> = ({ title, value, icon: Icon }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm flex items-center space-x-4">
    <div className="bg-blue-100 p-3 rounded-full">
      <Icon className="w-7 h-7 text-blue-600" />
    </div>
    <div>
      <p className="text-gray-500 text-sm font-medium">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

const AdminDashboard: React.FC = () => {
    const totalStudents = STUDENTS.length;
    const totalTeachers = TEACHERS.length;
    const totalClasses = [...new Set(STUDENTS.map(s => s.class))].length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Students" value={totalStudents} icon={Icons.users} />
        <StatCard title="Total Teachers" value={totalTeachers} icon={Icons.profile} />
        <StatCard title="Total Classes" value={totalClasses} icon={Icons.school} />
        <StatCard title="Revenue (Term)" value="$1,250" icon={Icons.dollar} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center"><Icons.send className="w-5 h-5 mr-2 text-blue-500"/>Send New Announcement</h3>
            <form className="space-y-4">
                <input type="text" placeholder="Title" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                <textarea placeholder="Message content..." rows={4} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"></textarea>
                <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                    Send to All
                </button>
            </form>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center"><Icons.notifications className="w-5 h-5 mr-2 text-blue-500"/>Recent Announcements</h3>
            <ul className="space-y-3">
                {ANNOUNCEMENTS_DATA.slice(0, 3).map(ann => (
                <li key={ann.id} className="p-3 border-l-4 border-blue-500 bg-blue-50 rounded-r-lg">
                    <p className="font-semibold text-blue-800">{ann.title}</p>
                    <p className="text-sm text-blue-700 mt-1 truncate">{ann.content}</p>
                    <p className="text-xs text-gray-500 mt-2">{ann.author} - {ann.date}</p>
                </li>
                ))}
            </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
