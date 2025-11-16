
import React from 'react';
import { ATTENDANCE_DATA, GRADES_DATA, FEES_DATA, ANNOUNCEMENTS_DATA, STUDENTS } from '../constants';
import { Icons } from '../components/icons';

const DashboardCard: React.FC<{ title: string; icon: React.ElementType; children: React.ReactNode; className?: string }> = ({ title, icon: Icon, children, className }) => (
  <div className={`bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow ${className}`}>
    <div className="flex items-center mb-4">
      <Icon className="w-6 h-6 text-blue-500" />
      <h3 className="text-lg font-semibold text-gray-800 ml-3">{title}</h3>
    </div>
    <div>{children}</div>
  </div>
);

const ParentDashboard: React.FC = () => {
  const childId = 's01'; // Mock parent's child
  const child = STUDENTS.find(s => s.id === childId);
  const attendance = ATTENDANCE_DATA[childId];
  const grades = GRADES_DATA[childId].slice(0, 4);
  const fees = FEES_DATA[childId];
  const announcements = ANNOUNCEMENTS_DATA.slice(0, 2);

  const presentDays = attendance.filter(a => a.status === 'Present').length;
  const attendancePercentage = (presentDays / attendance.length * 100).toFixed(1);
  const outstandingFee = fees.find(f => f.paid < f.total);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Your Child's Overview: {child?.name}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Attendance Summary */}
        <DashboardCard title="Attendance Summary" icon={Icons.attendance}>
            <div className="text-center">
                <div className="text-5xl font-bold text-blue-600">{attendancePercentage}%</div>
                <p className="text-gray-600 mt-2">Overall Attendance</p>
            </div>
        </DashboardCard>

        {/* Fee Status */}
        <DashboardCard title="Fee Status" icon={Icons.fees}>
            {outstandingFee ? (
              <div>
                <p className="text-3xl font-bold text-red-500">${outstandingFee.total - outstandingFee.paid}</p>
                <p className="text-gray-600 mt-1">Due for {outstandingFee.term}</p>
                <p className="text-sm text-gray-500">Due Date: {outstandingFee.dueDate}</p>
              </div>
            ) : (
              <div>
                <p className="text-3xl font-bold text-green-500">All Clear!</p>
                <p className="text-gray-600 mt-1">No outstanding fees.</p>
              </div>
            )}
        </DashboardCard>
        
        {/* Quick Contact */}
        <DashboardCard title="Quick Contact" icon={Icons.messages}>
            <button className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors">
              Message Class Teacher
            </button>
        </DashboardCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Child's Recent Grades */}
        <DashboardCard title="Child's Recent Grades" icon={Icons.grades}>
          <ul className="space-y-3">
            {grades.map(grade => (
              <li key={grade.subject} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-800">{grade.subject}</p>
                  <p className="text-sm text-gray-500">Exam: {grade.exam}</p>
                </div>
                <div className="text-right">
                    <p className={`font-bold text-lg ${grade.score >= 80 ? 'text-green-600' : grade.score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>{grade.score}%</p>
                    <p className="text-xs text-gray-500">{grade.score}/{grade.maxScore}</p>
                </div>
              </li>
            ))}
          </ul>
        </DashboardCard>
        
        {/* Announcements */}
        <DashboardCard title="School Announcements" icon={Icons.notifications}>
          <ul className="space-y-3">
            {announcements.map(ann => (
              <li key={ann.id} className="p-3 border-l-4 border-blue-500 bg-blue-50 rounded-r-lg">
                <p className="font-semibold text-blue-800">{ann.title}</p>
                <p className="text-sm text-blue-700 mt-1">{ann.content}</p>
              </li>
            ))}
          </ul>
        </DashboardCard>
      </div>
    </div>
  );
};

export default ParentDashboard;
