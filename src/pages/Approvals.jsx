import React, { useState } from 'react';
import { CheckCircle, XCircle, Search, Filter, User } from 'lucide-react';

const Approvals = () => {
  const [activeTab, setActiveTab] = useState('All Request');
  
  const stats = [
    { title: 'Approve this week', value: '2', sub: '+12% vs last week', color: 'border-teal-500' },
    { title: 'Pending review', value: '3', sub: '3 new today', color: 'border-yellow-500' },
    { title: 'Rejected this week', value: '1', sub: '-5% vs last week', color: 'border-red-500' },
  ];

  const [requests, setRequests] = useState([
    { id: 1,name: 'Sarah Connor', role: 'Teacher', type: 'Leave Request', date: '2026-04-10', status: 'Pending' },
    {id: 2, name: 'Sarah Connor', role: 'Teacher', type: 'Leave Request', date: '2026-04-10', status: 'Approved' },
    {id: 3, name: 'Sarah Connor', role: 'Teacher', type: 'Leave Request', date: '2026-04-10', status: 'Approved' },
    { id: 4,name: 'Sarah Connor', role: 'Teacher', type: 'Leave Request', date: '2026-04-10', status: 'Pending' },
    { id: 5,name: 'Sarah Connor', role: 'Teacher', type: 'Leave Request', date: '2026-04-10', status: 'Rejected' },
  ]);
  const statusOptions = ['All Status', 'Pending', 'Approved', 'Rejected'];
  const [statusFilter, setStatusFilter] = useState('All Status');

 const filteredRequests =requests.filter(req => {
  const matchesTab = activeTab === 'Pending' ? req.status === 'Pending' : true;
  
  // அடுத்து டிராப்-டவுன் ஸ்டேட்டஸ் ஃபில்டர்
  const matchesStatus = statusFilter === 'All Status' ? true : req.status === statusFilter;
  
  return matchesTab && matchesStatus;
});
const handleUpdateStatus = (id, newStatus) => {
  setRequests(prev => prev.map(req => 
    req.id === id ? { ...req, status: newStatus } : req
  ));
};


  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Approvals</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((s, i) => (
          <div key={i} className={`bg-white p-6 rounded-2xl border-l-4 shadow-sm ${s.color}`}>
            <p className="text-gray-500 text-sm">{s.title}</p>
            <h2 className="text-3xl font-bold my-1">{s.value}</h2>
            <p className="text-xs text-gray-400">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Tabs & Filters */}
      <div className="flex flex-wrap flex-col md:flex-row justify-between gap-4 mb-6">
        <div className="flex gap-2 bg-white p-1 rounded-xl w-fit border">
          {['All Request', 'Pending'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} 
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === tab ? 'bg-gray-100 text-gray-900' : 'text-gray-500'
              }`}>
              {tab}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <div className="flex flex-wrap items-center bg-white px-3 border rounded-xl">
            <Search size={18} className="text-gray-400"/>
            <input placeholder="Search..." className="p-2 outline-none w-32"/>
          </div>
          <select 
  className="flex items-center gap-2 bg-white px-4 border rounded-xl text-sm outline-none"
  onChange={(e) => setStatusFilter(e.target.value)}
>
  {statusOptions.map((status) => (
    <option key={status} value={status}>{status}</option>
  ))}
</select>
        </div>
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border p-2">
        {filteredRequests.map((req, i) => (
          <div key={i} className="flex flex-wrap flex-col sm:flex-row items-start sm:items-center justify-between p-4 border-b last:border-0 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-100 rounded-full"><User size={20} className="text-gray-600"/></div>
              <div>
                <p className="font-bold">{req.name} <span className="text-gray-400 font-normal">. {req.role}</span></p>
                <p className="text-sm text-gray-500">Medical Leave request for 3 days</p>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
              <p>📄 {req.type}</p>
              <p>📅 {req.date}</p>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                req.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 
                req.status === 'Approved' ? 'bg-green-100 text-green-700' : 
                'bg-purple-100 text-purple-700'
              }`}>
                {req.status}
              </span>
              
              {req.status === 'Pending' && (
  <div className="flex gap-2">
    <button 
      onClick={() => handleUpdateStatus(req.id, 'Approved')}
      className="flex items-center gap-1 text-green-600 border border-green-600 px-3 py-1 rounded-lg hover:bg-green-50"
    >
      <CheckCircle size={14}/> Approve
    </button>
    <button 
      onClick={() => handleUpdateStatus(req.id, 'Rejected')}
      className="flex items-center gap-2 text-red-600 border border-red-600 px-3 py-1 rounded-lg hover:bg-red-50"
    >
      <XCircle size={14}/> Reject
    </button>
  </div>
)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Approvals;