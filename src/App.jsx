import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route,Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import Academic from './pages/Academic';
import Attendance from './pages/Attendance';
import Fees from './pages/Fees';
import Communication from './pages/Communication';
import Reports from './pages/Reports';
import Documents from './pages/Documents';
import Settings from './pages/Settings';
import Approvals from './pages/Approvals';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import MyClasses from './pages/teacher/MyClasses';
import Students from './pages/teacher/Students';
import TeacherAttendance from './pages/teacher/TeacherAttendance';
import Assignment from './pages/teacher/Assignment';
import ExamsMarks from './pages/teacher/ExamsMarks';
import Messages from './pages/teacher/Messages';
import TeacherSettings from './pages/teacher/TeacherSettings';
import { StudentProvider } from './context/StudentContext';
import StudentModal from './components/StudentModal';
import ParentDashboard from './pages/parent/ParentDashboard';
import ParentAttendance from './pages/parent/ParentAttendance';
import FeesActivity from './pages/parent/FeesActivity';
import ParentMessages from './pages/parent/ParentMessages';
function App() {
  const [isOpen, setIsOpen] = useState(false);
  const role = localStorage.getItem('userRole');
  return (
    <StudentProvider>
    <Router>
      <Routes>
        {/* 1. லாகின் பக்கம் (Layout-க்கு வெளியே) */}
        <Route path="/login" element={<LoginPage key={Date.now()} />} />
        <Route path="/" element={<Navigate to="/login" />} />

        {/* 2. Layout-க்குள் வரும் பாதுகாக்கப்பட்ட பக்கங்கள் */}
        <Route path="/*" element={
          role ? (
            <Layout isOpen={isOpen} setIsOpen={setIsOpen} role={role}>
              <Routes>
                {/* Admin Routes */}
                {role === 'Admin' && (
                  <>
                    <Route path="/dashboard" element={<Dashboard />} />
      
        <Route path="/user-management" element={<UserManagement />} />
        <Route path="/academic" element={<Academic />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/fees" element={<Fees />} />
        <Route path="/communication" element={<Communication />} />
        <Route path="/reports" element={<Reports />} />
         <Route path="/documents" element={<Documents />} />
        <Route path="/settings" element={<Settings/>} />
        <Route path="/approvals" element={<Approvals/>} />
        </>
                )}
        {role === 'Teacher' && (
  <>
    <Route path="/dashboard" element={<TeacherDashboard />} />
    <Route path="/my-classes" element={<MyClasses />} />
    <Route path="/students" element={<Students />} />
     <Route path="/attendance" element={<TeacherAttendance />} />
     <Route path="/assignment" element={<Assignment />} />
     <Route path="/exams-marks" element={<ExamsMarks />} />
     <Route path="/messages" element={<Messages/>} />
     <Route path="/settings" element={<TeacherSettings/>} />
    
  </>
                )}
                {role === 'Parent' && (
  <>
    <Route path="/dashboard" element={<ParentDashboard />} />
    <Route path="/attendance" element={<ParentAttendance />} />
    <Route path="/fees-activity" element={<FeesActivity />} />
    <Route path="/messages" element={<ParentMessages />} />
  </>
)}
        <Route path="*" element={<Navigate to="/dashboard" />} />
       </Routes>
      </Layout>
      ) : (
            <Navigate to="/login" />
          )
        } />
      </Routes>
    </Router>
    </StudentProvider>
  );
}

export default App;