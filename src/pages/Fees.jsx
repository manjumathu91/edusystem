import React, { useState } from 'react';
import {Search, Calendar, FileDown, Edit2, Trash2 } from 'lucide-react';
import * as XLSX from 'xlsx';

const Fees = () => {
    const [activeTab, setActiveTab] = useState('Fee Structure');
  const stats = [
    { label: 'Total collected', val: '$25,200', color: 'border-green-500', bg: 'bg-green-50' },
    { label: 'Pending/Partial', val: '$11,800', color: 'border-orange-500', bg: 'bg-orange-50' },
    { label: 'Total overdue', val: '$6,600', color: 'border-red-500', bg: 'bg-red-50' },
  ];

  const [feeData, setFeeData] = useState([
    { id: 1,title: 'Tution Fee', grade: 'Grade 3-5', amount: '$5,200', type: 'Annual' },
    { id: 2,title: 'Activity Fee', grade: 'Grade 3-8', amount: '$800', type: 'Annual' },
    {id: 3, title: 'Transport Fee', grade: 'Grade 3-8', amount: '$1,200', type: 'Annual' },
    { id: 4,title: 'Library Fee', grade: 'Grade 3-8', amount: '$400', type: 'Annual' },
    {id: 5, title: 'Lab Fee', grade: 'Grade 6-8', amount: '$600', type: 'Annual' },
    {id: 6, title: 'Sports Fee', grade: 'Grade 3-8', amount: '$350', type: 'Quarterly' },
  ]);
  // Delete பங்க்ஷன்
const handleDelete = (idToDelete) => {
   setFeeData(feeData.filter(item => item.id !== idToDelete));
};

// Export Excel பங்க்ஷன்
const handleExport = () => {
  const worksheet = XLSX.utils.json_to_sheet(feeData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Fees");
  XLSX.writeFile(workbook, "Fee_Report.xlsx");
};

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Fee Management</h1>
          <p className="text-gray-500 text-sm">Track fees structure, payments and pending.</p>
        </div>
        <button onClick={handleExport} className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-medium shadow-sm">
          <FileDown size={18} /> Export Excel
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className={`bg-white p-6 rounded-3xl border-l-8 ${stat.color} shadow-sm`}>
            <p className="text-gray-400 text-sm">{stat.label}</p>
            <h3 className="text-3xl font-bold mt-2">{stat.val}</h3>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-4 border-b border-gray-100 pb-2">
       <button 
    onClick={() => setActiveTab('Fee Structure')} 
    className={`px-4 py-2 text-sm font-medium ${activeTab === 'Fee Structure' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-400'}`}
  >
    Fee Structure
  </button>
  
  <button 
    onClick={() => setActiveTab('Payments')} 
    className={`px-4 py-2 text-sm font-medium ${activeTab === 'Payments' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-400'}`}
  >
    Payments
  </button>

  <button 
    onClick={() => setActiveTab('Pending dues')} 
    className={`px-4 py-2 text-sm font-medium ${activeTab === 'Pending dues' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-400'}`}
  >
    Pending dues
  </button>
      </div>

      {/* Fee Categories */}
      {activeTab === 'Fee Structure' && (
        <div className="space-y-4 animate-in fade-in duration-500">
          <h2 className="font-bold text-lg">Fee Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {feeData.map((cat) => (
  <div key={cat.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
    <div className="flex flex-wrap justify-between items-start">
      <div>
        <h3 className="font-bold">{cat.title}</h3>
        <p className="text-xs text-gray-400">{cat.grade}</p>
      </div>
      <div className="flex gap-2">
        {/* Edit Function - இப்போதைக்கு console log போட்டு வைக்கலாம் */}
        <Edit2 
          size={16} 
          className="text-gray-400 cursor-pointer hover:text-blue-500" 
          onClick={() => console.log("Edit clicked for:", cat.id)}
        />
        {/* Delete Function */}
        <Trash2 
          size={16} 
          className="text-gray-400 cursor-pointer hover:text-red-500" 
          onClick={() => handleDelete(cat.id)} 
        />
      </div>
    </div>
          </div>
        
     ) )}
    </div>
  </div>
      )}  
{/* Payments Section */}
{activeTab === 'Payments' && (
  <div className="space-y-6 animate-in fade-in duration-500">
    
    {/* 1. Filter Bar & Search */}
    <div className="flex gap-4 items-center bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Search Student or roll no..." 
          className="w-full pl-10 pr-4 py-2 border rounded-xl text-sm outline-none focus:border-blue-500" 
        />
      </div>
      <select className="border px-4 py-2 rounded-xl text-sm text-gray-500 outline-none">
        <option>All Months</option>
        <option>January</option>
        <option>February</option>
        <option>March</option>
        <option>April</option>
      </select>
    </div>

    {/* 2. Table */}
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-400">
          <tr>
            <th className="p-4">STUDENT</th>
            <th className="p-4">GRADE & SECTION</th>
            <th className="p-4">FEE TYPE</th>
            <th className="p-4">RECEIPT NO.</th>
            <th className="p-4">AMOUNT</th>
            <th className="p-4">PAID DATE</th>
            <th className="p-4">STATUS</th>
            <th className="p-4">METHOD</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {[
            { name: 'Liam Smith', id: 'STD-10231', grade: 'Grade 5 - A', fee: 'Tution', receipt: 'REC-8821', amt: '$2,500', date: '15 Oct 2024', status: 'Paid', method: 'Online' },
            { name: 'John Smith', id: 'STD-10245', grade: 'Grade 6 - B', fee: 'Transport', receipt: '-', amt: '$450', date: '-', status: 'Pending', method: '-' },
            { name: 'Michael Chang', id: 'STD-10258', grade: 'Grade 4 - C', fee: 'Exam', receipt: '-', amt: '$150', date: '-', status: 'Overdue', method: '-' },
          ].map((p, i) => (
            <tr key={i} className="hover:bg-gray-50 transition-colors">
              <td className="p-4 flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                <div>
                  <p className="font-bold">{p.name}</p>
                  <p className="text-[10px] text-gray-400">{p.id}</p>
                </div>
              </td>
              <td className="p-4">{p.grade}</td>
              <td className="p-4">{p.fee}</td>
              <td className="p-4">{p.receipt}</td>
              <td className="p-4 font-bold">{p.amt}</td>
              <td className="p-4 text-gray-500">{p.date}</td>
              <td className="p-4">
                <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                  p.status === 'Paid' ? 'bg-green-50 text-green-600' : 
                  p.status === 'Pending' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'
                }`}>
                  {p.status}
                </span>
              </td>
              <td className="p-4 text-gray-500">{p.method}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  </div>
)}
{activeTab === 'Pending dues' && (
  <div className="space-y-6 animate-in fade-in duration-500">
    {/* Title Section */}
    <div>
      <h2 className="font-bold text-lg">Pending Dues</h2>
      <p className="text-sm text-gray-500">5 outstanding records: Total Due <span className="font-bold text-black">$18,500</span></p>
    </div>

    {/* Table */}
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[800px]">
          <thead className="bg-gray-50 text-gray-400">
            <tr>
              <th className="p-4">STUDENT</th>
              <th className="p-4">GRADE & SECTION</th>
              <th className="p-4">FEE TYPE</th>
              <th className="p-4">DUE AMOUNT</th>
              <th className="p-4">DAYS OVERDUE</th>
              <th className="p-4">DUE DATE</th>
              <th className="p-4">STATUS</th>
              <th className="p-4">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {[
              { name: 'John Smith', id: 'STD-10245', grade: 'Grade 6-B', fee: 'Transport', due: '$6,200', days: '-', date: '2026-04-15', status: 'Pending' },
              { name: 'Michael Chang', id: 'STD-10258', grade: 'Grade 4-C', fee: 'Exam', due: '$5,400', days: '44D', date: '2026-03-15', status: 'Overdue' },
              { name: 'Ethan Jones', id: 'STD-10262', grade: 'Grade 6-A', fee: 'Tuition', due: '$5,800', days: '38D', date: '2026-03-15', status: 'Overdue' },
            ].map((p, i) => (
              <tr key={i} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                  <div>
                    <p className="font-bold">{p.name}</p>
                    <p className="text-[10px] text-gray-400">{p.id}</p>
                  </div>
                </td>
                <td className="p-4">{p.grade}</td>
                <td className="p-4">{p.fee}</td>
                <td className="p-4 font-bold">{p.due}</td>
                <td className={`p-4 font-bold ${p.days !== '-' ? 'text-red-500' : ''}`}>{p.days}</td>
                <td className="p-4 text-gray-500">{p.date}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                    p.status === 'Pending' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'
                  }`}>
                    {p.status}
                  </span>
                </td>
                <td className="p-4 text-blue-600 font-bold cursor-pointer hover:underline flex items-center gap-1">
                  🔔 Remainder
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
)}
</div>

);
};
export default Fees;