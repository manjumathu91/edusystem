import React,{useState,useContext} from 'react';
import { StudentContext } from '../context/StudentContext';
import StudentModal from '../components/StudentModal';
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
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const { isModalOpen, setIsModalOpen } = useContext(StudentContext);
  const { students, setStudents,addAnnouncement,announcements } = useContext(StudentContext);
  const { activities, setActivities} = useContext(StudentContext);
  const [isAnnounceOpen, setIsAnnounceOpen] = useState(false);
  const [newMsg, setNewMsg] = useState("");
  const openModal = () => setIsStudentModalOpen(true);
  const closeModal = () => setIsStudentModalOpen(false);
  const [approvals, setApprovals] = useState([
  { id: 1, name: "Sarah Connor - Medical leave" },
  { id: 2, name: "John Doe - Half day leave" },
  { id: 3, name: "Alice - Field trip request" }
]);
const handleAddStudent = () => {
  // 1. மோடாலை ஓபன் செய் (UI)
  setIsModalOpen(true); 

  // 2. டேட்டாவை Context-க்கு அனுப்பு (இதுதான் டேபிளையும் ஆக்டிவிட்டியையும் அப்டேட் செய்யும்)
  
  
  // 3. மோடாலை மூடு
  
  };
const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };
const handleAction = (id, actionType) => {
  // டேட்டாவை நீக்குவதற்கு முன்னால் மெசேஜ் காட்டலாம்
  const actionMessage = actionType === 'Approve' ? "Request Approved!" : "Request Rejected!";
  
  // மெசேஜ் காட்ட (alert-க்கு பதில் நீங்க Toast கூட யூஸ் பண்ணலாம்)
  alert(actionMessage); 

  // பிறகு டேட்டாவை நீக்கவும்
  setApprovals(approvals.filter(item => item.id !== id));
};
const { addStudent } = useContext(StudentContext);
const handleFormSubmit = () => {
    const newStudent = { /* உங்கள் ஃபார்ம் டேட்டா */ };
    addStudent(newStudent); // ஒரே பங்க்ஷன், ரெண்டு இடத்தையும் அப்டேட் பண்ணிடும்!
};
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
             <div className="flex flex-wrap justify-between items-center">
        <p className="text-xl">Mangage our dashboard currently access records</p>
        <div className="flex gap-3">
          <button onClick={() => handleAddStudent()} className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition">
            + Add Student
          </button>
          {isModalOpen && <StudentModal />}
          <button onClick={() => setIsAnnounceOpen(true)} className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 transition">
            + New Announcement
          </button>
          {isAnnounceOpen && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl">
      <h2 className="text-xl font-bold mb-4">Post New Announcement</h2>
      
      <textarea
        className="w-full border border-gray-200 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        placeholder="Type your announcement here..."
        rows="4"
        value={newMsg}
        onChange={(e) => setNewMsg(e.target.value)}
      ></textarea>

      <div className="flex gap-3 mt-6">
        <button 
          onClick={() => setIsAnnounceOpen(false)}
          className="flex-1 py-3 text-gray-500 font-medium hover:bg-gray-50 rounded-2xl"
        >
          Cancel
        </button>
        <button 
          onClick={() => {
            if(newMsg.trim()) {
              addAnnouncement(newMsg); // Context-க்கு மெசேஜ் போகும்
              setNewMsg(""); // மெசேஜ் பாக்ஸை காலி பண்ணும்
              setIsAnnounceOpen(false); // மோடலை மூடும்
            }
          }}
          className="flex-1 py-3 bg-indigo-600 text-white font-medium rounded-2xl shadow-lg shadow-indigo-200"
        >
          Post Announcement
        </button>
      </div>
    </div>
  </div>
)}
        </div>
      </div>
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
  {activities.map((act, i) => (
  <div key={i} className="flex gap-3 items-center">
    <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">👤</div>
    <div>
      {/* இங்கே act.message என்பதற்கு பதிலாக act.name என்று மாற்றவும் */}
      <p className="text-sm font-medium">{act.message}</p> 
      <p className="text-[10px] text-gray-400">{act.time}</p>
    </div>
  </div>
))}
    </div>
  </div>

  {/* Alert */}
  
{/* Alert Section */}
<div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
  <div className="flex justify-between items-center mb-4">
    <h3 className="font-bold text-lg">Alert</h3>
    <span className="bg-red-100 text-red-600 text-[10px] px-2 py-1 rounded-full">
      {activities.length} New
    </span>
  </div>
  <p className="text-gray-400 text-xs mb-4">{activities.length} unread notifications</p>
  
  <div className="space-y-3">
    {/* Context-ல் இருந்து activities-ஐ எடுத்து லூப் பண்றோம் */}
    {announcements.map((ann) => (
    <div key={ann.id} className="p-3 bg-blue-50 rounded-2xl flex gap-3 items-center border border-blue-100">
      <div className="text-blue-500 bg-white p-2 rounded-full shadow-sm">🔔</div>
      <p className="text-xs text-gray-600 font-medium">{ann.message}</p>
      
    </div>
    ))}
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