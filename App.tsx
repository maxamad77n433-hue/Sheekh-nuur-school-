
import React, { useState, useCallback } from 'react';
import { UserRole, User } from './types';
import { USERS } from './constants';
import { Icons } from './components/icons';

// Pages
import StudentDashboard from './pages/StudentDashboard';
import ParentDashboard from './pages/ParentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';
import SchoolProfile from './pages/SchoolProfile';
import MessagesPage from './pages/MessagesPage';
import AttendancePage from './pages/AttendancePage';
import GradesPage from './pages/GradesPage';
import AssignmentsPage from './pages/AssignmentsPage';
import FeesPage from './pages/FeesPage';

type Page = 'dashboard' | 'attendance' | 'grades' | 'assignments' | 'messages' | 'fees' | 'profile';

const Sidebar: React.FC<{
  activePage: Page;
  setActivePage: (page: Page) => void;
  currentUser: User;
  isMobileOpen: boolean;
  setIsMobileOpen: (isOpen: boolean) => void;
}> = ({ activePage, setActivePage, currentUser, isMobileOpen, setIsMobileOpen }) => {
  
  const getNavItems = (role: UserRole) => {
    const commonItems = [
      { id: 'dashboard', label: 'Dashboard', icon: Icons.dashboard },
    ];
    const studentParentItems = [
      { id: 'attendance', label: 'Attendance', icon: Icons.attendance },
      { id: 'grades', label: 'Grades', icon: Icons.grades },
      { id: 'assignments', label: 'Assignments', icon: Icons.assignments },
    ];
    
    switch (role) {
      case UserRole.Student:
        return [...commonItems, ...studentParentItems, { id: 'fees', label: 'Fees', icon: Icons.fees }, { id: 'messages', label: 'Messages', icon: Icons.messages }, { id: 'profile', label: 'School Profile', icon: Icons.school }];
      case UserRole.Parent:
        return [...commonItems, ...studentParentItems, { id: 'fees', label: 'Fees', icon: Icons.fees }, { id: 'messages', label: 'Messages', icon: Icons.messages }, { id: 'profile', label: 'School Profile', icon: Icons.school }];
      case UserRole.Teacher:
        return [...commonItems, { id: 'attendance', label: 'Mark Attendance', icon: Icons.attendance }, { id: 'grades', label: 'Enter Grades', icon: Icons.grades }, { id: 'assignments', label: 'Upload Assignments', icon: Icons.assignments }, { id: 'messages', label: 'Announcements', icon: Icons.messages }, { id: 'profile', label: 'School Profile', icon: Icons.school }];
      case UserRole.Admin:
        return [...commonItems, { id: 'profile', label: 'School Profile', icon: Icons.school }];
      default:
        return commonItems;
    }
  };

  const navItems = getNavItems(currentUser.role);
  
  const NavLink: React.FC<{ item: { id: Page, label: string, icon: React.FC<any> } }> = ({ item }) => (
      <li key={item.id}>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setActivePage(item.id);
            setIsMobileOpen(false);
          }}
          className={`flex items-center p-2 rounded-lg transition-colors duration-200 ${
            activePage === item.id
              ? 'bg-blue-600 text-white'
              : 'text-gray-600 hover:bg-blue-100 hover:text-blue-700'
          }`}
        >
          <item.icon className="w-5 h-5" />
          <span className="ml-3">{item.label}</span>
        </a>
      </li>
  );

  return (
    <>
      <aside className={`fixed top-0 left-0 z-40 w-64 h-screen transition-transform ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 bg-white border-r border-gray-200`}>
        <div className="h-full px-3 py-4 overflow-y-auto">
          <div className="flex items-center mb-6 px-2">
              <Icons.school className="w-8 h-8 text-blue-600" />
              <span className="self-center text-xl font-semibold whitespace-nowrap ml-2 text-gray-800">Sheikh Nuur</span>
          </div>
          <ul className="space-y-2 font-medium">
            {navItems.map(item => <NavLink key={item.id} item={item as any}/>)}
          </ul>
        </div>
      </aside>
      {isMobileOpen && <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={() => setIsMobileOpen(false)}></div>}
    </>
  );
};

const Header: React.FC<{
  currentUser: User;
  setCurrentUser: (user: User) => void;
  setIsMobileOpen: (isOpen: boolean) => void;
}> = ({ currentUser, setCurrentUser, setIsMobileOpen }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const switchRole = (role: UserRole) => {
    setCurrentUser(USERS[role]);
    setDropdownOpen(false);
  };
  
  return (
    <header className="fixed top-0 left-0 right-0 z-20 lg:left-64 bg-white border-b border-gray-200 px-4 py-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
            <button onClick={() => setIsMobileOpen(true)} className="lg:hidden p-2 mr-2 text-gray-600 rounded-lg hover:bg-gray-100">
                <Icons.menu className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-semibold text-gray-800 hidden sm:block">Welcome, {currentUser.name}</h1>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100">
              <img src={currentUser.avatarUrl} alt="User" className="w-8 h-8 rounded-full" />
              <span className="hidden md:inline text-gray-700">{currentUser.role}</span>
              <Icons.chevronDown className={`w-4 h-4 text-gray-500 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                {Object.values(UserRole).map(role => (
                  <a
                    key={role}
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      switchRole(role);
                    }}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Login as {role}
                  </a>
                ))}
              </div>
            )}
          </div>
          <button className="p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700">
            <Icons.notifications className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};


const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User>(USERS[UserRole.Student]);
  const [activePage, setActivePage] = useState<Page>('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleSetCurrentUser = useCallback((user: User) => {
    setCurrentUser(user);
    setActivePage('dashboard');
  }, []);

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        if (currentUser.role === UserRole.Student) return <StudentDashboard />;
        if (currentUser.role === UserRole.Parent) return <ParentDashboard />;
        if (currentUser.role === UserRole.Teacher) return <TeacherDashboard />;
        if (currentUser.role === UserRole.Admin) return <AdminDashboard />;
        return null;
      case 'attendance':
        return <AttendancePage user={currentUser} />;
      case 'grades':
        return <GradesPage user={currentUser} />;
      case 'assignments':
        return <AssignmentsPage user={currentUser} />;
      case 'messages':
        return <MessagesPage user={currentUser} />;
      case 'fees':
        return <FeesPage user={currentUser} />;
      case 'profile':
        return <SchoolProfile />;
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        currentUser={currentUser} 
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      <Header 
        currentUser={currentUser} 
        setCurrentUser={handleSetCurrentUser} 
        setIsMobileOpen={setIsMobileOpen}
      />
      <main className="lg:ml-64 pt-20 p-4 sm:p-6">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
