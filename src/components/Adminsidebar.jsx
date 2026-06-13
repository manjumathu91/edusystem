import React from 'react';
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, CalendarDays, ReceiptText, MessageSquare, BarChart3, FileText, Settings, CheckCircle2, GraduationCap, X, LogOut } from 'lucide-react';
import profileImage from '../assets/profile.png';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'User Management', icon: <Users size={20} /> },
    { name: 'Academic', icon: <BookOpen size={20} /> },
    { name: 'Attendance', icon: <CalendarDays size={20} /> },
    { name: 'Fees', icon: <ReceiptText size={20} /> },
    { name: 'Communication', icon: <MessageSquare size={20} /> },
    { name: 'Reports', icon: <BarChart3 size={20} /> },
    { name: 'Documents', icon: <FileText size={20} /> },
    { name: 'Settings', icon: <Settings size={20} /> },
    { name: 'Approvals', icon: <CheckCircle2 size={20} /> },
  ];
  const handleLogout = (e) => {
    e.preventDefault(); // இது அவசியம்
   
    sessionStorage.clear(); // இதையும் சேர்த்துக் கொள்ளுங்கள்
    setTimeout(() => {// லோக்கல் ஸ்டோரேஜை சுத்தம் செய்ய
    window.location.href = '/';
    },100);// லாகின் பக்க ரவுட் (உங்க ரவுட் '/login' எனில் அங்கேயும் '/login' என்று மாற்றுங்கள்)
  };

  return (
    <div className={`fixed top-0 left-0 z-50 w-64 h-screen bg-blue-700 text-white p-5 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 flex flex-col `}>
      
      {/* லோகோ மற்றும் க்ளோஸ் பட்டன் */}
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-2 text-xl font-bold">
          <GraduationCap size={30} /> EDUSMART
        </div>
        <button className="lg:hidden text-white" onClick={toggleSidebar}>
          <X size={24} />
        </button>
      </div>

      {/* மெனு லிங்க்ஸ் (flex-1 மூலம் இது மேலேயே இருக்கும்) */}
      <ul className="space-y-2 flex-1">
        {menuItems.map((item) => (
          <li key={item.name}>
            <NavLink 
              to={`/${item.name.toLowerCase().replace(' ', '-')}`}
              onClick={() => window.innerWidth < 768 && toggleSidebar()}
              className={({ isActive }) => 
                `flex items-center gap-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-blue-800' : 'hover:bg-blue-800'}`
              }
            >
              {item.icon} <span>{item.name}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      {/* புரொபைல் மற்றும் லாக்-அவுட் பகுதி (கீழே இருக்கும்) */}
      <div className="mt-auto border-t border-purple-400 pt-4">
        <div className="flex items-center gap-2 mb-3">
           <img src={profileImage} className="w-8 h-8 rounded-full" />
           <div className="text-xs">
             <p className="font-semibold">Manju Chelladurai</p>
             <p>ADMIN</p>
           </div>
        <a href="#"onClick={handleLogout} className="flex items-center gap-4 text-white/80 hover:text-white">
                  <LogOut size={20} />
                  <span>LogOut</span>
                </a>
    </div>
    </div>
    </div>
  );
};

export default Sidebar;