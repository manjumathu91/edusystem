import React from 'react';
import { Search, Bell } from 'lucide-react';
import adminProfile from '../assets/profile.png'; // அட்மின் போட்டோ
import teacherProfile from '../assets/teacher.webp';     // டீச்சர் போட்டோ

const Header = () => {
  // localStorage-ல் இருந்து ரோலை எடுக்கிறோம்
  const role = localStorage.getItem('userRole'); 

  // ரோலை பொறுத்து பெயர் மற்றும் போட்டோவை முடிவு செய்கிறோம்
  const name = role === 'Admin' ? 'Manju Chelladurai' : 
             role === 'Teacher' ? 'Sanjana Babu' : 
             'MathuPriya';
  const profilePic = role === 'Admin' ? adminProfile : teacherProfile;

  return (
    <header className="flex flex-wrap justify-between items-center bg-white px-6 py-2">
      {/* Search Bar */}
      <div className="flex bg-gray-100 px-4 py-1.5 rounded-full w-full md:w-1/3 items-center gap-2">
        <Search size={16} className="text-gray-500" />
        <input type="text" placeholder="Search......" className="bg-transparent outline-none w-full text-sm" />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        <Bell size={20} className="text-gray-600 cursor-pointer" />

        <div className="flex items-center gap-2">
          <img 
            src={profilePic}
            alt="Profile" 
            className="w-9 h-9 rounded-full border" 
          />
          <div>
            <p className="text-sm font-semibold">{name}</p>
            <p className="text-xs text-gray-800">{role}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;