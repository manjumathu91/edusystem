import React, { useState } from 'react';
import { Search, Filter, ChevronDown } from 'lucide-react';

const Students = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState('All Classes');
  const [searchQuery, setSearchQuery] = useState(''); // இதைச் சேர்க்கவும்
  
  const classes = ['AllClasses', 'Class 10-A', 'Class 10-B', 'Class 10-C', 'Class 10-D'];
  
  const students = [
    { name: 'Emma Watson', id: 'STU-2023-001', class: '10-A', attendance: 98, status: 'Excellent', grade: 'A+', score: 92 },
    { name: 'Marcus Johnson', id: 'STU-2023-042', class: '10-B', attendance: 82, status: 'Need Attention', grade: 'B', score: 76 },
    { name: 'Sophia Chen', id: 'STU-2023-118', class: '10-A', attendance: 100, status: 'Excellent', grade: 'A', score: 88 },
    { name: 'Lucas Garcia', id: 'STU-2023-055', class: '10-C', attendance: 68, status: 'At Risk', grade: 'C', score: 58 },
    { name: 'Olivia Smith', id: 'STU-2023-089', class: '10-B', attendance: 94, status: 'Good', grade: 'A-', score: 84 },
  ];
  const filteredStudents = students.filter(student => {
  // சர்ச் ஃபில்டர்
  const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        student.id.toLowerCase().includes(searchQuery.toLowerCase());
  
  const normalizedSelected = selectedClass.replace('Class ', '').replace('-', '');
  const normalizedStudent = student.class.replace('-', '');
  const matchesClass = selectedClass === 'All Classes' ? true : student.class === selectedClass.replace('Class ', '');
  
  return matchesSearch && matchesClass;
});

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Students</h2>
      
      {/* Search & Filter Bar */}
      <div className="flex gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search by name or ID..." 
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500" 
            value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Dropdown Button */}
        <div className="relative">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition"
          >
            <Filter size={20} /> {selectedClass} <ChevronDown size={16} />
          </button>

          {/* Dropdown Menu */}
          {isOpen && (
            <div className="absolute top-full right-0 mt-2 w-40 bg-white border border-gray-100 rounded-2xl shadow-xl z-50 overflow-hidden">
              {classes.map((cls) => (
                <button 
                  key={cls}
                  onClick={() => {
                    setSelectedClass(cls);
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-blue-50 text-sm font-medium transition"
                >
                  {cls}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-sm">
            
            <tr>
              <th className="p-6">STUDENT</th>
              <th className="p-6">CLASS</th>
              <th className="p-6">ATTENDANCE %</th>
              <th className="p-6">PERFORMANCE</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredStudents.map((stu, index) => (
              <tr key={index} className="hover:bg-gray-50 transition">
                <td className="p-6 flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600">
                    {stu.name[0]}
                  </div>
                  <div>
                    <div className="font-bold">{stu.name}</div>
                    <div className="text-xs text-gray-400">{stu.id}</div>
                  </div>
                </td>
                <td className="p-6 font-semibold text-gray-700">{stu.class}</td>
                <td className="p-6">
                  <span className={`font-bold ${stu.attendance > 90 ? 'text-green-500' : stu.attendance < 75 ? 'text-red-500' : 'text-orange-500'}`}>
                    {stu.attendance}%
                  </span>
                  <span className="text-gray-400 text-sm ml-2">{stu.status}</span>
                </td>
                <td className="p-6">
                  <div className="flex items-center gap-3">
                    <span className="font-bold">{stu.grade}</span>
                    <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: `${stu.score}%` }}></div>
                    </div>
                    <span className="text-sm text-gray-600">{stu.score}/100</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Students;