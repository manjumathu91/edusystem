import React,{ useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, CheckCircle, FileText, BarChart, Settings,GraduationCap, LogOut, MessageSquare } from 'lucide-react';
import teacherImage from '../assets/teacher.webp';
const TeacherSidebar = ({ isOpen, toggleSidebar }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'My Classes', icon: <BookOpen size={20} /> },
    { name: 'Students', icon: <Users size={20} /> },
    { name: 'Attendance', icon: <CheckCircle size={20} /> },
    { name: 'Assignment', icon: <FileText size={20} /> },
    { name: 'Exams Marks', icon: <BarChart size={20} /> },
    { name: 'Messages', icon: <MessageSquare size={20} /> },
  ];

  return (
    <div className={`fixed top-0 left-0 z-50 w-64 h-screen bg-blue-700 text-white p-5 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 flex flex-col `}>
      {/* Logo Area */}
      <div className="flex justify-between items-center mb-10">
      <div className="p-6 text-2xl font-bold flex items-center gap-2">
        <GraduationCap size={30} />EduSmart
      </div>
       <button 
  className="lg:hidden absolute top-4 right-4 text-white" 
  onClick={toggleSidebar}
>
  X
</button></div>

      {/* Menu Links */}
      <nav className="mt-4">
        {menuItems.map((item) => (
          <Link
            key={item.name} 
            to={`/${item.name.toLowerCase().replace(' ', '-')}`} //url change pannum
            className="flex items-center gap-4 px-6 py-3 hover:bg-[#5b34bc] transition-all"
          >
            {item.icon}
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>


      {/* Logout at bottom */}
      <div className="absolute bottom-6 w-full px-6">
        <div className="flex items-center gap-3 mb-4">
                  <img 
                    src={teacherImage}
                    alt="Profile" 
                    className="w-10 h-10 rounded-full border-2 border-white"
                  />
                  <div className="flex flex-col">
                    <span className="font-bold text-sm">Sanjana Babu</span>
                    <span className="text-xs text-blue-200">Teacher</span>
                  </div>
                </div>
        <Link to="/settings" className="flex items-center gap-4 text-white/80 hover:text-white transition">
  <Settings size={20} /> 
  <span>Settings</span>
</Link>
      </div>
    </div>
  );
};

export default TeacherSidebar;