import React, { createContext, useState } from 'react';

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [students,setStudents] = useState([
      { id: 'STU-24001', name: 'Aliya',type: 'Students', email: 'aliaya.j@example.com', grade: 'Grade 5',section: 'A', guardian: 'Ramasamy',relation: 'Father', status: 'Active', date: '15/24/2023' },
      { id: 'STU-24002', name: 'Sarawathi',type: 'Students', email: 'saras.w@example.com', grade: 'Grade 7',section: 'B', guardian: 'Renuka',relation: 'Mother', status: 'Inactive', date: 'Oct 22, 2023' },
      { id: 'STU-24003', name: 'Amudhan ',type: 'Students', email: 'amudhu.j@example.com', grade: 'Grade 8',section: 'A', guardian: 'Michael Johnson',relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
      { id: 'STU-24004', name: 'Sarth',type: 'Students', email: 'sa.w@example.com', grade: 'Grade 6',section: 'B', guardian: 'Emma', relation: 'Mother',status: 'Inactive', date: 'Oct 22, 2023' },
      { id: 'STU-24005', name: 'Rohini',type: 'Students', email: 'rohini.j@example.com', grade: 'Grade 9',section: 'A', guardian: 'Johnson',relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
      { id: 'STU-24006', name: 'Santhosh',type: 'Students', email: 'sarahosh.w@example.com', grade: 'Grade 6',section: 'B', guardian: 'Williams', relation: 'Mother',status: 'Inactive', date: 'Oct 22, 2023' },
      { id: 'STU-24007', name: 'Arul',type: 'Students', email: 'arul.j@example.com', grade: 'Grade 8',section: 'A', guardian: 'Mich Johns',relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
      { id: 'STU-24008', name: 'Swan',type: 'Students', email: 'swan.w@example.com', grade: 'Grade 6',section: 'B', guardian: 'Mahalakshmi',relation: 'Mother', status: 'Inactive', date: 'Oct 22, 2023' },
      { id: 'STU-24009', name: 'Ramo',type: 'Students', email: 'ramo.j@example.com', grade: 'Grade 5',section: 'A', guardian: 'Michael ',relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
      { id: 'STU-24010', name: 'Nithya',type: 'Students', email: 'niya.w@example.com', grade: 'Grade 6',section: 'B', guardian: 'Soniya', relation: 'Mother',status: 'Inactive', date: 'Oct 22, 2023' },
      { id: 'STU-24011', name: 'Ayura',type: 'Students', email: 'ayura.j@example.com', grade: 'Grade 5',section: 'A', guardian: 'Rajasekar',relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
      { id: 'STU-24012', name: 'selvam',type: 'Students', email: 'selvam.w@example.com', grade: 'Grade 6',section: 'B', guardian: 'Emmam', relation: 'Mother', status: 'Inactive', date: 'Oct 22, 2023' },
      { id: 'STU-24013', name: 'Allis',type: 'Students', email: 'alex.j@example.com', grade: 'Grade 6',section: 'A', guardian: 'Babu',relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
      { id: 'STU-24014', name: 'Somya',type: 'Students', email: 'sowh.w@example.com', grade: 'Grade 6',section: 'B', guardian: 'Mani',  relation: 'Mother',status: 'Inactive', date: 'Oct 22, 2023' },
      { id: 'STU-24015', name: 'latha',type: 'Students', email: 'latha.j@example.com', grade: 'Grade 5',section: 'A', guardian: 'Chelldurai',relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
   ]);
   const [users, setUsers] = useState([
    { id: 'STF-101', name: 'Ravi', type: 'Staff', email: 'ravi@school.com', phone: '9876543210', dept: 'Math' },
    { id: 'STF-102', name: 'Rajesh', type: 'Staff', email: 'ravi@school.com', phone: '9876543210', dept: 'Math' },
    { id: 'STF-103', name: 'Priya', type: 'Staff', email: 'ravi@school.com', phone: '9876543210', dept: 'Math' },
    { id: 'PAR-001', name: 'Devi', type: 'Parents', email: 'devi@gmail.com', phone: '9988734655' },
    { id: 'PAR-002', name: 'Niranjan', type: 'Parents', email: 'devi@gmail.com', phone: '9688776634' },
    { id: 'PAR-003', name: 'Veerasamy', type: 'Parents', email: 'devi@gmail.com', phone: '9888776655' }
  ]);
  const [activities, setActivities] = useState([
  { message: "Liam smith admitted to Grade 5", time: "3 minutes ago" },
  { message: "Emily Brown paid fee for Term 1", time: "12 minutes ago" },
  { message: "Emily Brown admitted to Grade 6", time: "25 minutes ago" }
]);
  const addStudent = (newStudent) => {
  setStudents((prev) => [...prev, newStudent]);

  // இங்கே பாருங்கள்: newStudent.name-க்கு பதில் newStudent.firstName-ஐப் பயன்படுத்துகிறோம்
  const studentName = `${newStudent.firstName} ${newStudent.lastName}`;
  const studentGrade = newStudent.grade;

  setActivities(prev => [{
    message: `${studentName} admitted to Grade ${studentGrade}`,
    time: "Just now"
  }, ...prev]);
};
const [announcements, setAnnouncements] = useState([
    { id: 1, message: "School holiday on Friday", type: "info" },
    { id: 2, message: "Exam results published", type: "alert" }
  ]);
  const addAnnouncement = (newMsg) => {
    setAnnouncements(prev => [{ id: Date.now(), message: newMsg, type: "info" }, ...prev]);
  };
  const handleApproval = (id, status) => {
  // 1. Approve/Reject pannapattavarai kandupidithu eduthukollungal
  const item = approvals.find(app => app.id === id);
  
  if (item) {
    // 2. Recent Activity-la add pannunga
    const newActivity = {
      id: Date.now(),
      message: `${item.name}'s ${item.request} has been ${status}ed`,
      time: "Just now"
    };
    
    // Recent activities state-ai update pannunga
    setActivities(prev => [newActivity, ...prev]);

    // 3. Pending Approvals-la irunthu remove pannunga
    setApprovals(prev => prev.filter(app => app.id !== id));
  }
};
  return (
    <StudentContext.Provider value={{ isModalOpen, setIsModalOpen,students, addStudent,setStudents,users, setUsers,activities, setActivities,announcements, setAnnouncements,addAnnouncement, }}>
      {children}
    </StudentContext.Provider>
  );
};