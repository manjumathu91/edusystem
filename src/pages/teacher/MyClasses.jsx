import React,{useState} from 'react';
import { Users, DoorOpen, Eye,Plus, CalendarDays,Edit, Trash2 } from 'lucide-react';

const MyClasses = () => {
  const [isAttendanceOpen, setIsAttendanceOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClass, setNewClass] = useState({ name: '', subject: '', students: '', room: '', time: '' });  
  const [classList, setClassList] = useState([
    {id: 1, name: 'Class 10-A', subject: 'Mathematics', students: 32, room: 'Room 201', time: 'Mon, Wed, Fri 9.00AM' },
    {id: 2, name: 'Class 10-B', subject: 'Mathematics', students: 30, room: 'Room 202', time: 'Tue, Thurs 10.30AM' },
    { id:3,name: 'Class 10-C', subject: 'Advanced Algebra', students: 28, room: 'Room 105', time: 'Mon, Wed, 2.00PM' },
    {id:4, name: 'Class 10-D', subject: 'Statistics', students: 26, room: 'Room 106', time: 'Tue, Thurs, Fri 11.00AM' },
  ]);
  // Add Class
const handleAddClass = (newClass) => {
  setClassList([...classList, { ...newClass, id: Date.now() }]);
};

// Delete Class
const handleDelete = (id) => {
  setClassList(classList.filter(c => c.id !== id));
};

// Edit Class
const handleEdit = (updatedClass) => {
  setClassList(classList.map(c => (c.id === updatedClass.id ? updatedClass : c)));
};
const handleOpenAttendance = (clsId) => {
  const cls = classList.find(c => c.id === clsId);
  setSelectedClass(cls);
  setIsAttendanceOpen(true);
};

  return (
   <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">My Classes</h1>
          <p className="text-gray-500 text-sm">Manage at yours classes and assign</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex flex-wrap items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold">
          <Plus size={18} /> Add Class
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classList.map((cls, index) => (
  <div 
    key={cls.id} 
    className="relative group bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 transform hover:-translate-y-2"
  >
    {/* Edit & Delete பட்டன்கள் */}
    <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="p-2 bg-gray-100 rounded-full hover:bg-blue-100 text-gray-500 hover:text-blue-600 transition-colors">
        <Edit size={14} />
      </button>
      <button onClick={() => handleDelete(cls.id)} className="p-2 bg-gray-100 rounded-full hover:bg-red-100 text-gray-500 hover:text-red-600 transition-colors">
        <Trash2 size={14} />
      </button>
    </div>
    {/* Header */}
    <div className="flex items-center gap-4 mb-6">
      <div className="bg-blue-50 p-3 rounded-2xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
      </div>
      <div>
        <h3 className="text-lg font-bold text-gray-800">{cls.name}</h3>
        <p className="text-sm text-blue-500 font-medium">{cls.subject}</p>
      </div>
    </div>

    {/* Details - ஐகான்களுடன் */}
    <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
      <div className="flex items-center gap-2 text-gray-600">
        <Users size={16} className="text-blue-400" /> {cls.students} Students
      </div>
      <div className="flex items-center gap-2 text-gray-600">
        <DoorOpen size={16} className="text-blue-400" /> {cls.room}
      </div>
    </div>
    
    <div className="text-sm text-gray-400 mb-6 flex items-center gap-2 bg-gray-50 p-2 rounded-lg">
      <CalendarDays size={16} /> {cls.time}
    </div>

    {/* Actions - Hover effects */}
    <div className="flex gap-3">
      <button className="flex-1 flex items-center justify-center gap-2 bg-gray-100 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-200 active:scale-95 transition-all">
        <Eye size={16} /> View
      </button>
      <button onClick={() => handleOpenAttendance(cls.id)} className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 active:scale-95 transition-all">
        Attendance
      </button>
    </div>
  </div>
))}
{isModalOpen && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
    <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl">
      <h2 className="text-xl font-bold mb-6">Add New Class</h2>
      
      <div className="space-y-4">
        <input placeholder="Class Name (e.g. 10-E)" className="w-full p-3 border rounded-xl" 
          onChange={(e) => setNewClass({...newClass, name: e.target.value})} />
        <input placeholder="Subject" className="w-full p-3 border rounded-xl" 
          onChange={(e) => setNewClass({...newClass, subject: e.target.value})} />
        <input placeholder="Students Count" type="number" className="w-full p-3 border rounded-xl" 
          onChange={(e) => setNewClass({...newClass, students: e.target.value})} />
        <input placeholder="Room Number" className="w-full p-3 border rounded-xl" 
          onChange={(e) => setNewClass({...newClass, room: e.target.value})} />
      </div>

      <div className="flex gap-3 mt-8">
        <button onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-xl border font-semibold">Cancel</button>
        <button 
          onClick={() => {
            handleAddClass(newClass);
            setIsModalOpen(false);
          }} 
          className="flex-1 py-3 rounded-xl bg-blue-600 text-white font-semibold">
          Save Class
        </button>
      </div>
    </div>
  </div>
)}
// attendance Modal
{isAttendanceOpen && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
    <div className="bg-white p-6 rounded-2xl w-96">
      <h3 className="font-bold mb-4">Mark Attendance for {selectedClass.name}</h3>
      {/* மாணவர் பட்டியல் மற்றும் செக்பாக்ஸ் வரும் */}
      <button onClick={() => setIsAttendanceOpen(false)} className="bg-blue-600 text-white w-full py-2 rounded-lg">
        Submit Attendance
      </button>
    </div>
  </div>
)}
      </div>
    </div>
  );
};

export default MyClasses;