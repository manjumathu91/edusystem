import React, { useState } from 'react';
import { FileText, Download, Trash2, Upload, Search, Filter,Award, Users } from 'lucide-react';
import * as XLSX from 'xlsx';
const Documents = () => {
  const [activeTab, setActiveTab] = useState('All documents');

  const stats = [
    { title: 'Total Documents', val: '12',icon: FileText, color: 'text-blue-600' },
    { title: 'Total Certificates', val: '3'},
    { title: 'Students Records', val: '9' },
    { title: 'Other files', val: '4' },
  ];

  const [documents, setDocuments] = useState([
    { id: 1, name: 'Enrollment Certificate - Liam Smith', meta: 'Liam smith . 2026-03-01 . 245KB . By Admin Office', tag: 'Certificates' },
    { id: 2, name: 'Grade 6 Report Card - Emily Brown', meta: 'Emily Brown . 2026-02-28 . 180KB . By Robert Chen', tag: 'Report Card' },
    { id: 3, name: 'School Calendar 2026', meta: '2026-01-10 . 520KB . By Principal', tag: 'Other' },
  ]);

  const certificatesData = [
    { title: 'Merit Certificate', name: 'Emily Brown', date: '2026-03-15', tag: 'Merit', color: 'bg-yellow-50 text-yellow-700', border: 'border-yellow-200' },
    { title: 'Completion Certificate', name: 'Liam Smith', date: '2026-03-15', tag: 'Completion', color: 'bg-indigo-50 text-indigo-700', border: 'border-indigo-200' },
    { title: 'Attendance Certificate', name: 'Noah Johnson', date: '2026-03-15', tag: 'Attendance', color: 'bg-green-50 text-green-700', border: 'border-green-200' },
  ];
  const handleExport = () => {
  // திரையில் தெரியும் டேட்டாவை எக்செல் ஆக்க, activeTab-க்கு ஏற்ப டேட்டாவை எடுப்போம்
  let dataToExport = [];
  
  if (activeTab === 'Certificates') {
    dataToExport = certificatesData.map(c => ({
      Title: c.title,
      Name: c.name,
      Date: c.date,
      Type: c.tag
    }));
  } else {
    dataToExport = docList.map(d => ({
      Name: d.name,
      Meta: d.meta,
      Type: d.tag
    }));
  }

  const worksheet = XLSX.utils.json_to_sheet(dataToExport);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Documents");
  XLSX.writeFile(workbook, "Documents_Report.xlsx");
};
const handleDownload = (certName) => {
  // இங்கே உங்கள் டவுன்லோட் லாஜிக் அல்லது API கால் கொடுக்கலாம்
  alert(`${certName} Downloading...`);
  // உதாரணத்திற்கு: window.open('certificate_url', '_blank');
};
// நீக்கும் பங்க்ஷன்
const handleDelete = (id) => {
  if (window.confirm("Do You Want to delete this document?")) {
    setDocuments(prevDocs => prevDocs.filter(doc => doc.id !== id));
  }
};

// டவுன்லோட் பங்க்ஷன்
const handleFileDownload = (docName) => {
  alert(`${docName} Downloding...`);
};

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex flex-wrap justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Documents</h1>
          <p className="text-gray-500 text-sm">Manage students records, certificates and uploaded files</p>
        </div>
        <button onClick={handleExport} className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border shadow-sm text-sm font-semibold">
          <Upload size={16} /> Export Excel
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border shadow-sm">
            <p className="text-3xl font-bold text-blue-900">{s.val}</p>
            <p className="text-sm text-gray-500">{s.title}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-4 mb-6">
        {['All documents', 'Student records', 'Certificates'].map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} 
            className={`px-6 py-2 rounded-xl font-semibold ${activeTab === tab ? 'bg-teal-100 text-teal-800' : 'bg-white border'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex-1 bg-white border rounded-xl px-4 py-2 flex items-center gap-2">
          <Search size={18} className="text-gray-400" />
          <input placeholder="Search Student or roll no..." className="w-full outline-none" />
        </div>
        <button className="bg-white border px-4 py-2 rounded-xl flex items-center gap-2"><Filter size={18}/> All Types</button>
      </div>

      {/* Conditional Rendering for Certificates vs List */}
      {activeTab === 'Certificates' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificatesData.map((c, i) => (
            <div key={i} className={`bg-white p-6 rounded-3xl border ${c.border} shadow-sm`}>
              <div className={`px-3 py-1 rounded-full text-xs font-bold w-fit mx-auto mb-4 ${c.color}`}>
                {c.tag}
              </div>
              <h3 className="font-bold text-lg mb-1">{c.title}</h3>
              <p className="text-sm text-gray-600">{c.name}</p>
              <p className="text-xs text-gray-400 mb-6">Issued: {c.date}</p>
              <button   onClick={() => handleDownload(c.title)}className="w-full py-2.5 rounded-xl border border-gray-200 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
                <Download size={16} /> Download Certificate
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border shadow-sm">
          {documents.map((d, i) => (
  <div key={d.id} className="flex flex-wrap items-center justify-between p-6 border-b">
    <div className="flex flex-wrap items-center gap-4">
      <div className="p-3 bg-red-50 text-red-500 rounded-lg"><FileText /></div>
      <div>
        <p className="font-bold">{d.name}</p>
        <p className="text-xs text-gray-400">{d.meta}</p>
      </div>
    </div>
    <div className="flex items-center gap-4">
      <span className="px-4 py-1 bg-teal-50 text-teal-600 rounded-full text-xs font-bold">{d.tag}</span>
      
      {/* Download பட்டன் */}
      <Download 
        size={18} 
        className="text-gray-400 cursor-pointer hover:text-blue-600" 
        onClick={() => handleFileDownload(d.name)} 
      />
      
      {/* Delete பட்டன் */}
      <Trash2 
        size={18} 
        className="text-red-400 cursor-pointer hover:text-red-600" 
        onClick={() => handleDelete(d.id)} 
      />
    </div>
  </div>
))}
        </div>
      )}
    </div>
  );
};
export default Documents;