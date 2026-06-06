import React,{useState} from 'react';
import { Users, GraduationCap, BookOpen, DollarSign, CheckCircle2, X } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// சார்ட் டேட்டா
const attendanceData = [
  { name: 'Mon', value: 50 }, { name: 'Tue', value: 75 }, { name: 'Wed', value: 65 },
  { name: 'Thu', value: 85 }, { name: 'Fri', value: 70 }, { name: 'Sat', value: 95 },
];

const feeData = [
  { name: 'Jan', amount: 40 }, { name: 'Feb', amount: 70 }, { name: 'Mar', amount: 60 },
  { name: 'Apr', amount: 45 }, { name: 'May', amount: 90 }, { name: 'Jun', amount: 50 },
];

const Dashboard = () => {
  const [approvals, setApprovals] = useState([
  { id: 1, name: "Sarah Connor - Medical leave" },
  { id: 2, name: "John Doe - Half day leave" },
  { id: 3, name: "Alice - Field trip request" }
]);
const handleAction = (id, actionType) => {
  // டேட்டாவை நீக்குவதற்கு முன்னால் மெசேஜ் காட்டலாம்
  const actionMessage = actionType === 'Approve' ? "Request Approved!" : "Request Rejected!";
  
  // மெசேஜ் காட்ட (alert-க்கு பதில் நீங்க Toast கூட யூஸ் பண்ணலாம்)
  alert(actionMessage); 

  // பிறகு டேட்டாவை நீக்கவும்
  setApprovals(approvals.filter(item => item.id !== id));
};
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* 1. Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Total Students", value: "1,250", icon: <Users size={24}/>, color: "text-blue-600", bg: "bg-blue-50" },
          { title: "Total Staff", value: "85", icon: <GraduationCap size={24}/>, color: "text-purple-600", bg: "bg-purple-50" },
          { title: "Total Classes", value: "48", icon: <BookOpen size={24}/>, color: "text-teal-600", bg: "bg-teal-50" },
          { title: "Total Revenue", value: "152k", icon: <DollarSign size={24}/>, color: "text-orange-600", bg: "bg-orange-50" },
        ].map((item, index) => (
          <div key={index} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className={`w-12 h-12 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center mb-4`}>{item.icon}</div>
            <p className="text-gray-500 text-sm">{item.title}</p>
            <h2 className="text-2xl font-bold">{item.value}</h2>
          </div>
        ))}
      </div>

      {/* 2. Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-lg mb-4">Attendance overview</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-lg mb-4">Fee collection</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={feeData}>
              <XAxis dataKey="name" />
              <Tooltip />
              <Bar dataKey="amount" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
           {/* 3. Bottom Section: Recent Activity, Alert, and Pending Approvals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
  
  {/* Recent Activity */}
  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
    <h3 className="font-bold text-lg mb-4">Recent Activity</h3>
    <p className="text-gray-400 text-xs mb-4">Live update from today</p>
    <div className="space-y-4">
      {[
        { name: "Liam smith admitted to Grade 5", time: "3 minutes ago" },
        { name: "Emily Brown paid fee for Term 1", time: "12 minutes ago" },
        { name: "Emily Brown admitted to Grade 6", time: "25 minutes ago" }
      ].map((act, i) => (
        <div key={i} className="flex gap-3 items-center">
          <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">👤</div>
          <div>
            <p className="text-sm font-medium">{act.name}</p>
            <p className="text-[10px] text-gray-400">{act.time}</p>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* Alert */}
  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
    <div className="flex justify-between items-center mb-4">
      <h3 className="font-bold text-lg">Alert</h3>
      <span className="bg-red-100 text-red-600 text-[10px] px-2 py-1 rounded-full">4 New</span>
    </div>
    <p className="text-gray-400 text-xs mb-4">4 unread notifications</p>
    <div className="space-y-3">
      <div className="p-3 bg-blue-50 rounded-2xl flex gap-3">
        <div className="text-blue-500">🔔</div>
        <p className="text-xs text-gray-600 font-medium">New Admission Request for Grade 5</p>
      </div>
      <div className="p-3 bg-amber-50 rounded-2xl flex gap-3">
        <div className="text-amber-500">⚠️</div>
        <p className="text-xs text-gray-600 font-medium">Fee payment overdue for 12 students</p>
      </div>
    </div>
  </div>

  {/* Pending Approvals */}
  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
    <div className="flex justify-between items-center mb-4">
      <h3 className="font-bold text-lg">Pending Approvals</h3>
      <span className="bg-orange-100 text-orange-600 text-[10px] px-2 py-1 rounded-full">3</span>
    </div>
    <div className="space-y-4">
  {approvals.length > 0 ? (
    approvals.map((item) => (
      <div key={item.id} className="border-b pb-3 last:border-0">
        <p className="text-sm font-medium mb-2">{item.name}</p>
        <div className="flex gap-2">
          <button 
            onClick={() => handleAction(item.id,'Approve')}
            className="flex-1 bg-green-600 text-white py-1 rounded-lg text-[10px] font-bold"
          >
            Approve
          </button>
          <button 
            onClick={() => handleAction(item.id,'Reject')}
            className="flex-1 border border-red-200 text-red-500 py-1 rounded-lg text-[10px] font-bold"
          >
            Reject
          </button>
        </div>
      </div>
    ))
  ) : (
    <p className="text-sm text-gray-400 text-center">No pending approvals</p>
  )}
</div>
    </div>
  </div>
</div>

  );
};

export default Dashboard;