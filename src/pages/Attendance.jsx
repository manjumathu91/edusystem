import React, { useState } from 'react';
import { Search, Calendar, FileDown } from 'lucide-react';
import * as XLSX from 'xlsx';
const Attendance = () => {
  const [activeTab, setActiveTab] = useState('Student Attendance');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('All Grade');
  
  const students = [
    { name: 'Liam Smith', roll: 'ADM001', class: 'Grade 5 A', status: 'Present' },
    { name: 'Noah Johnson', roll: 'ADM002', class: 'Grade 4 A', status: 'Absent' },
    { name: 'Emily Brown', roll: 'ADM003', class: 'Grade 6 B', status: 'Late' },
  ];
  const handleExportExcel = () => {
    // எந்த டேப் ஆக்டிவாக இருக்கிறதோ அதற்கேற்ப டேட்டாவை எடுக்கவும்
    const dataToExport = activeTab === 'Student Attendance' ? students : staff;
    
    // வொர்க்ஷீட் உருவாக்கவும்
    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Attendance");

    // ஃபைலை டவுன்லோட் செய்யவும்
    XLSX.writeFile(workbook, `${activeTab.replace(/\s+/g, '_')}.xlsx`);
  };

  const staff = [
    { name: 'James Anderson', id: 'EMP-1001', dept: 'Mathematics', role: 'Senior Teacher' },
    { name: 'Priya Sharma', id: 'EMP-1002', dept: 'Science', role: 'HOD' },
    { name: 'Robert Hughes', id: 'EMP-1003', dept: 'English', role: 'Teacher' }
  ];
  // Search மற்றும் Filter செய்யப்பட்ட டேட்டா
const filteredStudents = students.filter((student) => {
  const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        student.roll.toLowerCase().includes(searchTerm.toLowerCase());
  const matchesGrade = selectedGrade === 'All Grade' || student.class === selectedGrade;
  
  return matchesSearch && matchesGrade;
});
const handleSaveBatch = () => {
    // இங்கே டேட்டாவை சேமிப்பதற்கான API கால் செய்யலாம்
    console.log("Saving batch..."); 

    // மெசேஜ் காட்டும் பகுதி
    alert("Batch saved successfully! Attendance has been recorded.");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex  flex-wrap justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Attendance</h1>
          <p className="text-gray-500">Track and manage student and staff attendance</p>
        </div>
        <button  onClick={handleExportExcel} className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-medium">
          <FileDown size={18} /> Export Excel
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-4 border-b border-gray-200">
        <button 
          onClick={() => setActiveTab('Student Attendance')}
          className={`pb-2 px-2 text-sm font-medium border-b-2 ${activeTab === 'Student Attendance' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'}`}
        >
          Student Attendance
        </button>
        <button 
          onClick={() => setActiveTab('Staff Attendance')}
          className={`pb-2 px-2 text-sm font-medium border-b-2 ${activeTab === 'Staff Attendance' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'}`}
        >
          Staff Attendance
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[ { label: 'Present', val: '21', color: 'bg-green-500', icon: '✅' },
           { label: 'Absent', val: '02', color: 'bg-red-500', icon: '❌' },
           { label: 'Late', val: '01', color: 'bg-orange-500', icon: '⏰' },
           { label: 'Excused', val: '01', color: 'bg-blue-600', icon: '📅' } ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                <h3 className="text-3xl font-bold mt-2">{stat.val}</h3>
              </div>
              <div className={`${stat.color} p-3 rounded-2xl text-white shadow-lg`}>{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Student Attendance Section */}
      {activeTab === 'Student Attendance' && (
        <div className="space-y-6">
          {/* Controls - Student */}
          <div className="flex flex-wrap gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input type="text" placeholder="Search Student or roll no..." className="w-full pl-10 pr-4 py-2 border rounded-xl text-sm" value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            <div className="flex items-center gap-2 border px-4 py-2 rounded-xl text-sm">
              <Calendar size={18} className="text-gray-400" /> 14-04-2026
            </div>
            <select 
  className="border px-4 py-2 rounded-xl text-sm"
  value={selectedGrade}
  onChange={(e) => setSelectedGrade(e.target.value)}
>
  <option>All Grade</option>
  <option>Grade 5 A</option>
  <option>Grade 4 A</option>
  <option>Grade 6 B</option>
</select>
            <button onClick={handleSaveBatch} className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-bold">Save Batch</button>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-400">
                <tr>{['STUDENT', 'ROLL NO', 'CLASS', 'STATUS', 'REMARKS'].map(h => <th key={h} className="p-4">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y">
                {filteredStudents.map((s, i) => (
                  <tr key={i}>
                    <td className="p-4 font-bold">{s.name}</td>
                    <td className="p-4">{s.roll}</td>
                    <td className="p-4">{s.class}</td>
                    <td className="p-4 flex gap-2">
                      <button className="px-3 py-1 rounded-full text-xs bg-green-50 text-green-600">Present</button>
                      <button className="px-3 py-1 rounded-full text-xs bg-red-50 text-red-600">Absent</button>
                    </td>
                    <td className="p-4"><input className="border rounded-lg p-1 w-full" placeholder="Add remarks" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Staff Attendance Section */}
      {activeTab === 'Staff Attendance' && (
        <div className="space-y-6">
          {/* Controls - Staff */}
          <div className="flex gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input type="text" placeholder="Search Staff name or ID..." className="w-full pl-10 pr-4 py-2 border rounded-xl text-sm"value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            <div className="flex items-center gap-2 border px-4 py-2 rounded-xl text-sm">
              <Calendar size={18} className="text-gray-400" /> 14-04-2026
            </div>
            <select className="border px-4 py-2 rounded-xl text-sm">
              <option>All Departments</option>
              <option>Mathematics</option>
              <option>Science</option>
            </select>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-bold">Save Batch</button>
          </div>
          <div className="bg-white rounded-3xl border border-gray-100 overflow-x-auto shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-400">
                <tr>{['STAFF DETAILS', 'ID', 'DEPT', 'ROLE', 'STATUS', 'ACTIONS'].map(h => <th key={h} className="p-4">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y">
                {staff.map((s, i) => (
                  <tr key={i}>
                    <td className="p-4 font-bold">{s.name}</td>
                    <td className="p-4 text-gray-500">{s.id}</td>
                    <td className="p-4">{s.dept}</td>
                    <td className="p-4 text-gray-500">{s.role}</td>
                    <td className="p-4 flex gap-2">
                      <button className="px-3 py-1 rounded-full text-[10px] bg-green-50 text-green-600 font-bold border">Present</button>
                      <button className="px-3 py-1 rounded-full text-[10px] text-gray-400 border">Absent</button>
                    </td>
                    <td className="p-4"><input className="border rounded-xl p-2 w-32 text-xs" placeholder="Add remarks" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;