
import React, { useState } from 'react';
import { TIMETABLE_DATA, STUDENTS } from '../constants';
import { Icons } from '../components/icons';
import { generateLessonPlanIdea } from '../services/geminiService';

const DashboardCard: React.FC<{ title: string; icon: React.ElementType; children: React.ReactNode; className?: string }> = ({ title, icon: Icon, children, className }) => (
  <div className={`bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow ${className}`}>
    <div className="flex items-center mb-4">
      <Icon className="w-6 h-6 text-blue-500" />
      <h3 className="text-lg font-semibold text-gray-800 ml-3">{title}</h3>
    </div>
    <div>{children}</div>
  </div>
);

const LessonPlanGenerator: React.FC = () => {
    const [subject, setSubject] = useState("Mathematics");
    const [grade, setGrade] = useState("8");
    const [topic, setTopic] = useState("");
    const [idea, setIdea] = useState("");
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        if (!topic) {
            setIdea("Please enter a topic.");
            return;
        }
        setLoading(true);
        setIdea("");
        const result = await generateLessonPlanIdea(subject, parseInt(grade), topic);
        setIdea(result);
        setLoading(false);
    };

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input type="text" value={subject} onChange={e => setSubject(e.target.value)} placeholder="Subject" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                <input type="number" value={grade} onChange={e => setGrade(e.target.value)} placeholder="Grade" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                <input type="text" value={topic} onChange={e => setTopic(e.target.value)} placeholder="Topic (e.g., 'Pythagorean Theorem')" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full flex justify-center items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300">
                {loading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Generating...
                    </>
                ) : "Generate Idea"}
            </button>
            {idea && (
                <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-gray-800 whitespace-pre-wrap">{idea}</p>
                </div>
            )}
        </div>
    );
};

const TeacherDashboard: React.FC = () => {
  const teacherId = 't01';
  const schedule = TIMETABLE_DATA[teacherId];
  const myClasses = [
      { name: 'Grade 8A', students: STUDENTS.filter(s => s.class === '8A').length },
      { name: 'Grade 7B', students: STUDENTS.filter(s => s.class === '7B').length }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <DashboardCard title="Today's Schedule" icon={Icons.attendance}>
                <div className="space-y-3">
                    {schedule.slice(0, 2).map(entry => (
                        <div key={entry.day} className="p-3 bg-gray-50 rounded-lg">
                        <p className="font-semibold text-gray-700">{entry.day}</p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-gray-600">
                            {entry.periods.map(p => <span key={p.time}>{p.time}: <strong>{p.subject}</strong></span>)}
                        </div>
                        </div>
                    ))}
                </div>
            </DashboardCard>
        </div>
        
        <DashboardCard title="My Classes" icon={Icons.users}>
            <ul className="space-y-3">
                {myClasses.map(c => (
                    <li key={c.name} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <span className="font-semibold text-gray-800">{c.name}</span>
                        <span className="text-gray-600">{c.students} Students</span>
                    </li>
                ))}
            </ul>
        </DashboardCard>
      </div>

      <DashboardCard title="Lesson Plan Idea Generator" icon={Icons.ai} className="lg:col-span-3">
        <LessonPlanGenerator />
      </DashboardCard>
    </div>
  );
};

export default TeacherDashboard;
