import React, { useState } from 'react';
import { Megaphone, Bell, Radio, Plus } from 'lucide-react';

const Communication = () => {
  const [activeTab, setActiveTab] = useState('Announcements');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [announcements, setAnnouncements] = useState([
  { id: 1, title: 'Annual Sports Day 2026', priority: 'High', status: 'Published', desc: 'We are excited to announce our annual sports day on April 25th...', audience: 'Everyone', date: '2026-04-10', by: 'Principal Johnson', expires: '2026-04-25', color: 'border-l-red-500' },
  { id: 2, title: 'Parent Teacher Conference', priority: 'Medium', status: 'Published', desc: 'The parent teacher conference is scheduled for April 20th...', audience: 'Parent, Staff', date: '2026-04-08', by: 'Admin Office', expires: '-', color: 'border-l-orange-500' },
  { id: 3, title: 'Library Book Return Reminder', priority: 'Low', status: 'Published', desc: 'Please return the library books before the due date...', audience: 'Student', date: '2026-04-08', by: 'Library Staff', expires: '-', color: 'border-l-blue-500' },
]);
const handleAddAnnouncement = () => {
  const title = document.getElementById('newTitle').value;
  const desc = document.getElementById('newDesc').value;
  
  const newPost = {
    id: Date.now(),
    title: title,
    desc: desc,
    priority: 'Medium',
    status: 'Published',
    audience: 'Everyone',
    date: new Date().toISOString().split('T')[0],
    by: 'Admin',
    expires: '-',
    color: 'border-l-green-500'
  };

  setAnnouncements([newPost, ...announcements]);
  setIsModalOpen(false);
};

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Communication</h1>
          <p className="text-gray-500 text-sm">Announcements, notifications and broadcasts</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex flex-wrap items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold">
          <Plus size={18} /> New Announcement
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-4 border-b border-gray-100 pb-2">
        {[
          { name: 'Announcements', icon: Megaphone },
          { name: 'Notifications', icon: Bell },
          { name: 'Broadcast', icon: Radio }
        ].map((tab) => (
          <button 
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.name ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400'
            }`}
          >
            <tab.icon size={18} /> {tab.name}
          </button>
        ))}
      </div>

      {/* Dynamic Content */}
      <div className="animate-in fade-in duration-500">
        
       {activeTab === 'Announcements' && (
  <div className="space-y-4">
    {announcements.map((item) => (
      <div key={item.id} className={`p-6 bg-white border border-gray-100 rounded-2xl shadow-sm border-l-4 ${item.color}`}>
        {/* Header Section */}
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-lg">{item.title}</h3>
          <div className="flex gap-2">
            <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded-md">{item.priority}</span>
            <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded-md">{item.status}</span>
          </div>
        </div>
        
        {/* Description */}
        <p className="text-gray-500 text-sm mt-2">{item.desc}</p>
        
        {/* Footer Meta-data */}
        <div className="flex flex-wrap gap-4 mt-4 text-[11px] text-gray-400">
          <span className="flex items-center gap-1">👤 {item.audience}</span>
          <span className="flex items-center gap-1">📅 {item.date}</span>
          <span className="flex items-center gap-1">✍️ {item.by}</span>
          {item.expires !== '-' && <span className="flex items-center gap-1">⏳ Expires {item.expires}</span>}
        </div>
      </div>
    ))}
  </div>
)}

        {activeTab === 'Notifications' && (
  <div className="space-y-8 animate-in fade-in duration-500">
    {[
      {
        title: 'Today',
        items: [
          { icon: 'check', text: 'New Admission Request', sub: 'A new admission request has been submitted for Grade 5', time: '08.30AM' },
          { icon: 'alert', text: 'Fee payment overdue', sub: '12 students have overdue fee payments', time: '07.15AM' },
          { icon: 'alert', text: 'Attendance Alert', sub: 'Attendance below 75% for 5 students this week.', time: '09.00AM' },
        ]
      },
      {
        title: 'Yesterday',
        items: [
          { icon: 'info', text: 'System update', sub: 'A new admission request has been submitted for Grade 5', time: '08.30AM' },
          { icon: 'info', text: 'New exam schedule posted', sub: '12 students have overdue fee payments', time: '07.15AM' },
          { icon: 'check', text: 'Grade 5A Attendance marked', sub: 'Attendance below 75% for 5 students this week.', time: '09.00AM' },
        ]
      },
      {
        title: 'Earlier',
        items: [
          { icon: 'info', text: 'Approval Request', sub: 'Sarah connor submitted a leave request', time: '08.30AM' },
          { icon: 'check', text: 'Student Fee payment Received', sub: 'Liam smith paid $5,200 tution fee for term 1', time: '07.15AM' },
        ]
      }
    ].map((section, idx) => (
      <div key={idx}>
        <h3 className="font-bold text-lg mb-4">{section.title}</h3>
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
          {section.items.map((item, i) => (
            <div key={i} className="flex justify-between items-start">
              <div className="flex gap-4">
                {/* Dynamic Icon Color based on status */}
                <div className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center ${
                  item.icon === 'check' ? 'bg-green-50 text-green-500' : 
                  item.icon === 'alert' ? 'bg-orange-50 text-orange-500' : 'bg-blue-50 text-blue-500'
                }`}>
                  {item.icon === 'check' ? '✓' : item.icon === 'alert' ? '!' : 'i'}
                </div>
                <div>
                  <p className="font-bold">{item.text}</p>
                  <p className="text-sm text-gray-400">{item.sub}</p>
                </div>
              </div>
              <span className="text-sm font-medium text-gray-500">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
)}
        {activeTab === 'Broadcast' && (
  <div className="grid grid-cols-3 gap-6 animate-in fade-in duration-500">
    {/* Left Side: Broadcast Form */}
    <div className="col-span-2 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
      <h3 className="font-bold">Broadcast channel</h3>
      <div className="grid grid-cols-3 gap-4">
        {['Email', 'SMS', 'Email & SMS'].map((opt) => (
          <div key={opt} className="border-2 border-blue-50 rounded-2xl p-4 cursor-pointer hover:border-blue-200">
            <p className="font-bold text-sm">{opt}</p>
            <p className="text-[10px] text-gray-400">Multi channel broadcast to maximum reach</p>
          </div>
        ))}
      </div>

      <div>
        <h3 className="font-bold mb-4">Recipient Group</h3>
        <div className="grid grid-cols-2 gap-4">
          {['All Students', 'All Parents', 'All Staff', 'Specific class'].map((group) => (
            <div key={group} className="flex justify-between border border-gray-100 p-3 rounded-xl text-sm">
              <span>{group}</span>
              <span className="font-bold text-gray-500">512</span>
            </div>
          ))}
        </div>
      </div>

      <input className="w-full p-4 border border-gray-100 rounded-xl" placeholder="Subject (Eg: Term 2 Fee Reminder)" />
      <textarea className="w-full p-4 border border-gray-100 rounded-xl" rows="4" placeholder="Write your message........"></textarea>
      
      <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold">Send Broadcast</button>
    </div>

    {/* Right Side: Stats */}
    <div className="space-y-4">
      <h3 className="font-bold">Stats Broadcast</h3>
      {[
        { val: '512+', label: 'Recipients', color: 'border-l-green-500' },
        { val: '807', label: 'Total Sent', color: 'border-l-indigo-500' },
        { val: '3', label: 'Email', color: 'border-l-purple-500' },
        { val: '1', label: 'SMS', color: 'border-l-orange-500' },
      ].map((stat, i) => (
        <div key={i} className={`bg-white p-4 rounded-2xl border-l-4 shadow-sm ${stat.color}`}>
          <p className="text-2xl font-bold">{stat.val}</p>
          <p className="text-xs text-gray-400">{stat.label}</p>
        </div>
      ))}
    </div>
  </div>
)}
{isModalOpen && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-2xl w-96 shadow-xl">
      <h2 className="font-bold text-lg mb-4">Create Announcement</h2>
      <input id="newTitle" placeholder="Title" className="w-full border p-2 mb-3 rounded-lg" />
      <textarea id="newDesc" placeholder="Description" className="w-full border p-2 mb-4 rounded-lg" rows="3" />
      <div className="flex gap-2 justify-end">
        <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-500">Cancel</button>
        <button onClick={handleAddAnnouncement} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold">Post</button>
      </div>
    </div>
  </div>
)}
      </div>
    </div>
  );
};

export default Communication;