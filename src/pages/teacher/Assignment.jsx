import React, { useState } from 'react';
import { Search, Filter, Plus, FileText, ChevronDown } from 'lucide-react';

const Assignment = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClassOpen, setIsClassOpen] = useState(false);
const [isStatusOpen, setIsStatusOpen] = useState(false);
const [searchQuery, setSearchQuery] = useState('');
const [selectedClass, setSelectedClass] = useState('All Classes');
const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [assignments] = useState([
    { id: 1, title: 'Quadratic Equations Practice set', class: '10-A', date: 'Apr 15, 2026', submission: '28/30', progress: 93, status: 'Active' },
    { id: 2, title: 'Algebraic Expressions', class: '10-C', date: 'Apr 13, 2026', submission: '30/30', progress: 100, status: 'Needs Grading' },
    { id: 3, title: 'Statistics chapter 4 problems', class: '10-D', date: 'Apr 18, 2026', submission: '25/25', progress: 100, status: 'Completed' },
    { id: 4, title: 'Trigonometry Introduction Quiz', class: '10-B', date: 'Apr 10, 2026', submission: '12/24', progress: 50, status: 'Active' },
  ]);
  const filteredAssignments = assignments.filter((a) => {
  const matchesSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase());
  const normalizedClass = selectedClass === 'All Classes' ? true : a.class === selectedClass.replace('Class ', '');
  
  // இதேபோல் ஸ்டேட்டஸிற்கும்
  const normalizedStatus = selectedStatus === 'All Status' ? true : a.status === selectedStatus;
  const matchesClass = selectedClass === 'All Classes' || a.class === selectedClass;
  const matchesStatus = selectedStatus === 'All Status' || a.status === selectedStatus;
  return matchesSearch && matchesClass && matchesStatus;
});

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      {/* ஹெடர் பகுதி */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <h2 className="text-2xl font-extrabold text-gray-900">Assignments</h2>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-[#5434D6] text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:bg-[#462bb8] transition">
          <Plus size={20} /> Create Assignment
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[ { label: 'Active Assignments', val: 12 }, { label: 'Needs Grading', val: 8 }, { label: 'Completed', val: 45 } ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <p className="text-gray-500 font-medium">{stat.label}</p>
            <h3 className="text-3xl font-bold mt-2">{stat.val}</h3>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-4 mb-6">
  {/* Search Bar */}
  <div className="relative flex-[2] min-w-[250px]">
    <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
    <input 
      type="text" 
      value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
      placeholder="Search assignments..." 
      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-100 outline-none" 
    />
  </div>

  {/* Class Dropdown */}
  {/* Class Dropdown */}
<div className="relative group flex-1 min-w-[150px]">
  <button className="flex items-center justify-between w-full px-4 py-3 rounded-xl border border-gray-100 bg-white text-gray-600 font-semibold hover:bg-gray-50 transition">
    <span>{selectedClass}</span> {/* இங்கே static text-க்கு பதில் state-ஐ கொடுங்கள் */}
    <ChevronDown size={16} className="text-gray-400 group-hover:rotate-180 transition-transform" />
  </button>
  <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-100 rounded-xl shadow-xl z-50 hidden group-hover:block">
    {['All Classes', ' 10-A', 'class 10-B', 'class 10-C', 'class 10-D'].map((item) => (
      <div key={item} onClick={() => setSelectedClass(item)} className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">{item}</div>
    ))}
  </div>
</div>

{/* Status Dropdown */}
<div className="relative group flex-1 min-w-[150px]">
  <button className="flex items-center justify-between w-full px-4 py-3 rounded-xl border border-gray-100 bg-white text-gray-600 font-semibold hover:bg-gray-50 transition">
    <span>{selectedStatus}</span> {/* இங்கே static text-க்கு பதில் state-ஐ கொடுங்கள் */}
    <ChevronDown size={16} className="text-gray-400 group-hover:rotate-180 transition-transform" />
  </button>
  <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-100 rounded-xl shadow-xl z-50 hidden group-hover:block">
    {['All Status', 'Active', 'Completed', 'Grading'].map((item) => (
      <div key={item} onClick={() => setSelectedStatus(item)} className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">{item}</div>
    ))}
  </div>
</div>
</div>

      {/* Table Section */}
      <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-400 text-xs uppercase">
              <tr>
                <th className="px-6 py-4">Assignment Title</th>
                <th className="px-6 py-4">Class</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Submissions</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredAssignments.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-bold flex items-center gap-3">
                    <FileText className="text-[#5434D6]" size={20} /> {a.title}
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-600">{a.class}</td>
                  <td className="px-6 py-4 text-gray-600">{a.date}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold">{a.submission} <span className="text-gray-400 font-normal">{a.progress}%</span></p>
                    <div className="w-24 h-2 bg-gray-100 rounded-full mt-1">
                      <div className="h-full bg-[#5434D6] rounded-full" style={{ width: `${a.progress}%` }}></div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${a.status === 'Active' ? 'bg-green-100 text-green-700' : a.status === 'Needs Grading' ? 'bg-yellow-100 text-yellow-700' : 'bg-purple-100 text-purple-700'}`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-[#5434D6] font-semibold underline">Grade</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {isModalOpen && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white p-8 rounded-3xl w-96">
      <h2 className="text-xl font-bold mb-4">Create New Assignment</h2>
      {/* இன்புட் ஃபீல்டுகள் */}
      <button onClick={() => setIsModalOpen(false)} className="bg-gray-200 p-2 rounded">Cancel</button>
      <button className="bg-blue-600 text-white p-2 ml-2 rounded">Save</button>
    </div>
  </div>
)}
    </div>
  );
};

export default Assignment;