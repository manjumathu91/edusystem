import React,{ useState } from 'react';
import { Plus, Users, BookOpen, Clock, Trash2, Edit2 } from 'lucide-react';

const Academic = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('Subjects');
    const [selectedGrade, setSelectedGrade] = useState('All Grade');
    const [searchTerm, setSearchTerm] = useState("");
const [filterGrade, setFilterGrade] = useState("All Grade");
const [editingIndex, setEditingIndex] = useState(null); 
const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [classList, setClassList] = useState( [
    
    { grade: 'Grade 5', section: 'Section A', room: '101', students: 32, teacher: 'Sarah Connor' },
    { grade: 'Grade 6', section: 'Section B', room: '205', students: 28, teacher: 'Robert Chen' },
    // இத அப்படியே நீங்க லிஸ்ட் பண்ணிக்கலாம்
  ]);
  const [subjectList, setSubjectList] = useState([
    { name: 'Mathematics', code: 'MATH101', teacher: 'Sarah Connor', hrs: '5h', grade: 'Grade 5' },
    { name: 'Science', code: 'SCI101', teacher: 'Robert Chen', hrs: '5h', grade: 'Grade 3' },
    { name: 'English', code: 'ENG101', teacher: 'Maria santos', hrs: '5h', grade: 'Grade 7' },
  ]);
  const [newClass, setNewClass] = useState({
  grade: '', section: '', room: '', teacher: '', students: 0
});
const handleAddClass = () => {
  setClassList([...classList, newClass]);
  setIsModalOpen(false); // மாடல் க்ளோஸ் ஆகிடும்
  setNewClass({ grade: '', section: '', room: '', teacher: '', students: 0 }); // ஃபார்ம் கிளியர் ஆகிடும்
};
const handleDelete = (indexToDelete) => {
  const updatedClasses = classList.filter((_, index) => index !== indexToDelete);
  setClassList(updatedClasses);
};
const handleEditClick = (index) => {
  setEditingIndex(index);
  setNewClass(classList[index]); // அந்த கார்டின் தகவலை ஃபார்மில் கொண்டு வர
  setIsEditModalOpen(true);
};
const handleUpdateClass = () => {
  const updatedList = [...classList];
  updatedList[editingIndex] = newClass; // அந்த குறிப்பிட்ட கார்டை அப்டேட் செய்ய
  setClassList(updatedList);
  setIsEditModalOpen(false);
  setEditingIndex(null);
  setNewClass({ grade: '', section: '', room: '', teacher: '', students: 0 }); // கிளியர் செய்ய
};
const handleDeleteSubject = (indexToDelete) => {
  setSubjectList(subjectList.filter((_, index) => index !== indexToDelete));
};
const filteredSubjects = subjectList.filter((sub) => {
  const matchesSearch = sub.name.toLowerCase().includes(searchTerm.toLowerCase()) ||sub.code.toLowerCase().includes(searchTerm.toLowerCase());
  const matchesGrade = filterGrade === "All Grade" || sub.grade === filterGrade;
  return matchesSearch && matchesGrade;
});
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Academic Management</h1>
          <p className="text-gray-500">Classes, subject, Timetable and exams</p>
        </div>
               <button 
        onClick={() => setIsModalOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2"
      >
        <Plus size={20} /> Add Class
      </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-4 border-b border-gray-200">
        {['Classes & sections', 'Subjects', 'Timetable', 'Exams & Results'].map((tab) => (
          <button key={tab}onClick={() => setActiveTab(tab)} className="pb-2 px-2 text-sm font-medium border-b-2 border-transparent hover:border-blue-600">
            {tab}
          </button>
        ))}
      </div>
       {/* Subjects Table - activeTab 'Subjects' ஆக இருந்தால் மட்டும் காட்டும் */}
      {activeTab === 'Subjects' && (
        <>
    <div className="flex justify-between items-center mb-6">
      {/* Search Input */}
      <div className="relative w-64">
        <input 
          type="text" 
          placeholder="Search by name or ID..." 
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
      </div>
      
     {/* Grade Dropdown */}
      <div className="flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-xl text-sm cursor-pointer relative">
  <select  className="bg-transonChange={(e) => setFilterGrade(e.target.value)parent focus:outline-none appearance-none cursor-pointer pr-4" value={filterGrade}  onChange={(e) => setFilterGrade(e.target.value)}>
    <option>All Grade</option>
    <option>Grade 3</option>
    <option>Grade 4</option>
    <option>Grade 5</option>
    <option>Grade 6</option>
    <option>Grade 7</option>
    <option>Grade 8</option></select>
  
</div>
    </div>
    
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 text-sm border-b">
                <th className="pb-4">SUBJECT NAME</th>
                <th className="pb-4">CODE</th>
                <th className="pb-4">TEACHER</th>
                <th className="pb-4">HRS/WK</th>
                <th className="pb-4">GRADE</th>
                <th className="pb-4">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y">
  {filteredSubjects.length > 0 ? (
    filteredSubjects.map((sub, i) => (
      <tr key={i} className="text-sm">
        <td className="py-4 font-bold">{sub.name}</td>
        <td className="py-4"><span className="bg-gray-100 px-2 py-1 rounded-md text-[10px]">{sub.code}</span></td>
        <td className="py-4">{sub.teacher}</td>
        <td className="py-4"><span className="bg-teal-50 text-teal-600 px-2 py-1 rounded-full text-[10px]">● {sub.hrs}</span></td>
        <td className="py-4">{sub.grade}</td>
        <td className="py-4 flex gap-2">
          <button><Edit2 size={16}/></button>
          <button onClick={() => handleDeleteSubject(i)}>
            <Trash2 size={16} className="text-red-500" />
          </button>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="6" className="py-4 text-center text-gray-500">No subjects found</td>
    </tr>
  )}
</tbody>
          </table>
        </div>
        </>
    )}
    {isModalOpen && (
        <div className="fixed inset-0 z-[100] bg-opacity-30 flex items-center justify-center ">
          <div className="bg-white p-8 rounded-3xl w-full max-w-lg shadow-xl">
            <h2 className="text-xl font-bold mb-6">Add New Class</h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-500">Grade </label>
                  <select className="w-full border p-2 rounded-lg mt-1"onChange={(e) => setNewClass({...newClass, grade: e.target.value})}>
                    <option>Select Grade</option>
                    <option>Grade 5</option>
                    <option>Grade 6</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-500">Section</label>
                  <input type="text" placeholder="A,B,C..." className="w-full border p-2 rounded-lg mt-1"onChange={(e) => setNewClass({...newClass, section: e.target.value})}
 />
                </div>
              </div>
              <div>
  <label className="text-xs text-gray-500">Students Count</label>
  <input 
    type="number" 
    placeholder="Enter number of students" 
    className="w-full border p-2 rounded-lg mt-1" 
    onChange={(e) => setNewClass({...newClass, studentsCount: e.target.value})} 
  />
</div>
              
              <div>
                <label className="text-xs text-gray-500">Room</label>
                <input type="text" placeholder="eg Room 101" className="w-full border p-2 rounded-lg mt-1" onChange={(e) => setNewClass({...newClass, room: e.target.value})} />
              </div>
              
              <div>
                <label className="text-xs text-gray-500">Class Teacher</label>
                <input type="text" placeholder="Teacher Name" className="w-full border p-2 rounded-lg mt-1" onChange={(e) => setNewClass({...newClass, teacher: e.target.value})}
 />
              </div>
            </div>

            <div className="flex gap-3 mt-8 justify-end">
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-2 border rounded-xl">Cancel</button>
              <button onClick={handleAddClass} className="px-6 py-2 bg-blue-600 text-white rounded-xl">Add Class</button>
            </div>
          </div>
        </div>
      )}

      {/* Class Cards Grid */}
      {activeTab === 'Classes & sections' && (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classList.map((cls, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><BookOpen /></div>
              <div className="flex gap-2 text-gray-400">
                <Edit2 size={18} className="cursor-pointer" onClick={() => handleEditClick(i)} />
                <Trash2 size={18} onClick={() => handleDelete(i)} className="cursor-pointer text-red-400" />
              </div>
            </div>
            <h3 className="text-lg font-bold">{cls.grade} - {cls.section}</h3>
            <p className="text-sm text-gray-500">Room {cls.room}</p>
            <div className="mt-4 text-xs text-gray-600 space-y-1">
              <p className="flex items-center gap-2"><Users size={14}/> {cls.students} Students</p>
              <p>Class Teacher: {cls.teacher}</p>
            </div>
            <div className="mt-4 bg-purple-50 text-purple-700 text-[10px] w-max px-2 py-1 rounded-md font-bold">
              {cls.grade}
            </div>
          </div>
        ))}
      </div>
      )}
     {activeTab === 'Timetable' && (
  <div className="space-y-6 animate-in fade-in duration-500">
    {/* Header & Search/Filter */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="relative w-full md:w-64">
        <input type="text" placeholder="Search by name or ID..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none" />
        <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
      </div>
      <div className="flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-xl text-sm cursor-pointer bg-white">
        <select className="bg-transparent focus:outline-none cursor-pointer">
          <option>Grade 3</option>
          <option>Grade 5</option>
          <option>Grade 6</option>
        </select>
      </div>
    </div>

    {/* Full Timetable Grid */}
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm overflow-x-auto">
      <div className="grid grid-cols-6 gap-4 min-w-[900px]">
        {/* Days Header */}
        <div className="text-gray-400 font-bold text-sm pb-2">TIME</div>
        {['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'].map(day => (
          <div key={day} className="text-gray-400 font-bold text-sm text-center pb-2">{day}</div>
        ))}

        {/* 08:00 AM Row */}
        <div className="text-sm font-medium pt-4 text-gray-500">08:00 AM</div>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded-lg"><p className="text-xs font-bold text-blue-900">Mathematics</p><p className="text-[10px] text-blue-600">Mr. Anderson</p></div>
        <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded-lg"><p className="text-xs font-bold text-green-900">Physics</p><p className="text-[10px] text-green-600">Dr. Banner</p></div>
        <div className="bg-purple-50 border-l-4 border-purple-500 p-3 rounded-lg"><p className="text-xs font-bold text-purple-900">English Lit.</p><p className="text-[10px] text-purple-600">Mrs. Smith</p></div>
        <div className="bg-orange-50 border-l-4 border-orange-500 p-3 rounded-lg"><p className="text-xs font-bold text-orange-900">World History</p><p className="text-[10px] text-orange-600">Mr. Jones</p></div>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded-lg"><p className="text-xs font-bold text-blue-900">Mathematics</p><p className="text-[10px] text-blue-600">Mr. Anderson</p></div>

        {/* Lunch Break Row */}
        <div className="col-span-6 py-4 text-center text-gray-400 text-xs font-bold border-y border-dashed mt-2">LUNCH BREAK</div>

        {/* 10:30 AM Row */}
        <div className="text-sm font-medium pt-4 text-gray-500">10:30 AM</div>
        <div className="bg-teal-50 border-l-4 border-teal-500 p-3 rounded-lg"><p className="text-xs font-bold text-teal-900">Chemistry</p><p className="text-[10px] text-teal-600">Dr. Pym</p></div>
        <div className="bg-orange-50 border-l-4 border-orange-500 p-3 rounded-lg"><p className="text-xs font-bold text-orange-900">World History</p><p className="text-[10px] text-orange-600">Mr. Jones</p></div>
        <div className="border-2 border-dashed border-gray-200 p-3 rounded-lg flex items-center justify-center text-gray-400 text-xs">+ Add Period</div>
        <div className="bg-pink-50 border-l-4 border-pink-500 p-3 rounded-lg"><p className="text-xs font-bold text-pink-900">English Lit.</p><p className="text-[10px] text-pink-600">Mrs. Smith</p></div>
        <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded-lg"><p className="text-xs font-bold text-green-900">Physics</p><p className="text-[10px] text-green-600">Dr. Banner</p></div>
      </div>
    </div>
  </div>
)}
{activeTab === 'Exams & Results' && (
  <div className="space-y-4 mt-6">
    {[
      { title: 'English Writing Assessment', date: 'April 16 2026', grade: 'Grade 6', subject: 'English', status: 'Completed', result: '4/6 Passed' },
      { title: 'Unit Test Mathematics', date: 'April 18 2026', grade: 'Grade 5', subject: 'Mathematics', status: 'Completed', result: '3/8 Passed' },
      { title: 'Mid Term Examination', date: 'April 20-25 2026', grade: 'Grade 5-8', subject: 'All Subjects', status: 'Scheduled', result: '8/8 Passed' },
      { title: 'Final Exam Term 1', date: 'May 5-15 2026', grade: 'Grade 3-8', subject: 'All Subjects', status: 'Planning', result: '' }
    ].map((exam, i) => (
      <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between hover:border-blue-200 transition-colors">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
            <span className="text-xl">🎓</span>
          </div>
          <div>
            <h3 className="font-bold text-sm">{exam.title}</h3>
            <p className="text-[10px] text-gray-500">{exam.date} • {exam.grade} • {exam.subject}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${
            exam.status === 'Completed' ? 'bg-green-50 text-green-600' : 
            exam.status === 'Scheduled' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'
          }`}>
            {exam.status}
          </span>
          {exam.result && <span className="text-xs font-bold text-gray-700">{exam.result}</span>}
          <div className="flex gap-2 text-gray-400">
            <span className="cursor-pointer">✏️</span>
            <span className="cursor-pointer text-red-400">🗑️</span>
          </div>
        </div>
      </div>
    ))}
  </div>
)}
{isEditModalOpen && (
  <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
    <div className="bg-white p-8 rounded-3xl w-full max-w-lg shadow-xl">
      <h2 className="text-xl font-bold mb-6">Edit Class</h2>
      <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-500">Grade </label>
                  <select className="w-full border p-2 rounded-lg mt-1"onChange={(e) => setNewClass({...newClass, grade: e.target.value})}>
                    <option>Select Grade</option>
                    <option>Grade 5</option>
                    <option>Grade 6</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-500">Section</label>
                  <input type="text" placeholder="A,B,C..." className="w-full border p-2 rounded-lg mt-1"onChange={(e) => setNewClass({...newClass, section: e.target.value})}
 />
                </div>
              </div>
              <div>
  <label className="text-xs text-gray-500">Students Count</label>
  <input 
    type="number" 
    placeholder="Enter number of students" 
    className="w-full border p-2 rounded-lg mt-1" 
    onChange={(e) => setNewClass({...newClass, studentsCount: e.target.value})} 
  />
</div>
              
              <div>
                <label className="text-xs text-gray-500">Room</label>
                <input type="text" placeholder="eg Room 101" className="w-full border p-2 rounded-lg mt-1" onChange={(e) => setNewClass({...newClass, room: e.target.value})} />
              </div>
              
              <div>
                <label className="text-xs text-gray-500">Class Teacher</label>
                <input type="text" placeholder="Teacher Name" className="w-full border p-2 rounded-lg mt-1" onChange={(e) => setNewClass({...newClass, teacher: e.target.value})}
 />
              </div>
            </div>

      <div className="flex gap-3 mt-8 justify-end">
        <button onClick={() => setIsEditModalOpen(false)} className="px-6 py-2 border rounded-xl">Cancel</button>
        <button onClick={handleUpdateClass} className="px-6 py-2 bg-blue-600 text-white rounded-xl">Update Class</button>
      </div>
    </div>
  </div>
)}
    </div>
  );
};

export default Academic;