import React from 'react';
import AdminSidebar from './AdminSidebar';   // உங்கள் அட்மின் சைடுபார் கோப்பு
import TeacherSidebar from './TeacherSidebar';
import ParentSidebar from './ParentSidebar';
import AIAssistantButton from './AIAssistantButton'; // உங்கள் டீச்சர் சைடுபார் கோப்பு
import Header from './AdminHeader';                // பொதுவான ஹெடர்
import { Menu } from 'lucide-react';

const Layout = ({ children, isOpen, setIsOpen, role }) => {
  return (
    <div className="flex bg-[#F7FBF9] min-h-screen w-full">
      
      {/* 1. ரோலைப் பொறுத்து சைடுபார் மாறும் */}
      {role === 'Admin' ? (
        <AdminSidebar isOpen={isOpen} toggleSidebar={() => setIsOpen(!isOpen)} />
      ) : (
        <TeacherSidebar isOpen={isOpen} toggleSidebar={() => setIsOpen(!isOpen)} />
      )}
      {role === 'Parent' && (
        <ParentSidebar isOpen={isOpen} toggleSidebar={() => setIsOpen(!isOpen)} />
      )}
      
      <main className="flex-1 bg-[#F7FBF9] lg:ml-64 overflow-x-hidden">
        {/* 2. ஹெடர் */}
        <Header role={role} />
        
        {/* 3. மொபைல் மெனு பட்டன் */}
        <div className="p-6 pb-0">
          <button 
            className="lg:hidden p-2 bg-[#6D3FE0] text-white rounded mb-4" 
            onClick={() => setIsOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>

        {/* 4. மெயின் கன்டென்ட் */}
        <div className="p-2">
          {children}
        </div>
      </main>
      {role !== 'Admin' && <AIAssistantButton />}
    </div>
  );
};

export default Layout;