
import React from 'react';
import { ASSIGNMENTS_DATA, GRADES_DATA, ANNOUNCEMENTS_DATA, TIMETABLE_DATA } from '../constants';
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

const StudentDashboard: React.FC = () => {
  const studentId = 's01'; // Mock current student
  const grades = GRADES_DATA[studentId].slice(0, 3);
  const assignments = ASSIGNMENTS_DATA.slice(0, 3);
  const announcements = ANNOUNCEMENTS_DATA.slice(0, 2);
  const timetable = TIMETABLE_DATA[studentId].slice(0, 2);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <DashboardCard title="Today's Schedule" icon={Icons.attendance} className="lg:col-span-2">
            <div className="space-y-3">
              {timetable.map(entry => (
                <div key={entry.day} className="p-3 bg-gray-50 rounded-lg">
                  <p className="font-semibold text-gray-700">{entry.day}</p>
                  <div className="flex space-x-4 mt-1 text-sm text-gray-600">
                    {entry.periods.map(p => <span key={p.time}>{p.time}: <strong>{p.subject}</strong></span>)}
                  </div>
                </div>
              ))}
            </div>
        </DashboardCard>
        
        {/* Recent Grades */}
        <DashboardCard title="Recent Grades" icon={Icons.grades}>
            <ul className="space-y-2">
              {grades.map(grade => (
                <li key={grade.subject} className="flex justify-between items-center text-gray-700">
                  <span>{grade.subject}</span>
                  <span className="font-bold text-blue-600">{grade.score}%</span>
                </li>
              ))}
            </ul>
        </DashboardCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Assignments */}
        <DashboardCard title="Upcoming Assignments" icon={Icons.assignments}>
          <ul className="space-y-3">
            {assignments.map(assignment => (
              <li key={assignment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-800">{assignment.title}</p>
                  <p className="text-sm text-gray-500">{assignment.subject} - Due: {assignment.dueDate}</p>
                </div>
                <a href={assignment.fileUrl} className="p-2 text-blue-600 hover:bg-blue-100 rounded-full">
                  <Icons.download className="w-5 h-5"/>
                </a>
              </li>
            ))}
          </ul>
        </DashboardCard>

        {/* Announcements */}
        <DashboardCard title="Announcements" icon={Icons.notifications}>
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

export default StudentDashboard;
