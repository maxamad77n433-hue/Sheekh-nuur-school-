
import React from 'react';
import { User, UserRole } from '../types';
import { ANNOUNCEMENTS_DATA } from '../constants';
import { Icons } from '../components/icons';

const MessagesPage: React.FC<{ user: User }> = ({ user }) => {
  if (user.role === UserRole.Admin || user.role === UserRole.Teacher) {
    return <AnnouncementsView />;
  }
  return <ParentStudentMessagesView />;
};

const AnnouncementsView: React.FC = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center"><Icons.send className="w-5 h-5 mr-2 text-blue-500"/>Send New Announcement</h3>
                <form className="space-y-4">
                    <input type="text" placeholder="Title" className="w-full p-2 border border-gray-300 rounded-lg" />
                    <textarea placeholder="Message content..." rows={4} className="w-full p-2 border border-gray-300 rounded-lg"></textarea>
                    <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700">
                        Send to All Parents & Students
                    </button>
                </form>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Announcements</h3>
                <ul className="space-y-3">
                    {ANNOUNCEMENTS_DATA.map(ann => (
                        <li key={ann.id} className="p-3 border-l-4 border-blue-500 bg-blue-50 rounded-r-lg">
                            <p className="font-semibold text-blue-800">{ann.title}</p>
                            <p className="text-sm text-blue-700 mt-1">{ann.content}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

const ParentStudentMessagesView: React.FC = () => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Chat with Ms. Fatima Ahmed</h2>
            <div className="h-96 border rounded-lg p-4 flex flex-col space-y-4 overflow-y-auto bg-gray-50">
                {/* Chat messages simulation */}
                <div className="flex justify-start">
                    <div className="bg-gray-200 p-3 rounded-lg max-w-xs">
                        <p className="text-sm text-gray-800">Good morning, I wanted to ask about Ali's progress in Mathematics.</p>
                    </div>
                </div>
                <div className="flex justify-end">
                    <div className="bg-blue-500 text-white p-3 rounded-lg max-w-xs">
                        <p className="text-sm">Good morning! Ali is doing very well. He scored an 88 on the mid-term and participates actively in class.</p>
                    </div>
                </div>
                 <div className="flex justify-start">
                    <div className="bg-gray-200 p-3 rounded-lg max-w-xs">
                        <p className="text-sm text-gray-800">That's wonderful to hear. Thank you!</p>
                    </div>
                </div>
            </div>
            <div className="mt-4 flex">
                <input type="text" placeholder="Type your message..." className="w-full p-3 border border-gray-300 rounded-l-lg focus:ring-blue-500 focus:border-blue-500" />
                <button className="bg-blue-600 text-white p-3 rounded-r-lg hover:bg-blue-700">
                    <Icons.send className="w-6 h-6"/>
                </button>
            </div>
        </div>
    );
};

export default MessagesPage;
