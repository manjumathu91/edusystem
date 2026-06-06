import React from 'react';
import { Outlet } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import {  LayoutDashboard, Users, BookOpen, CheckCircle, FileText, BarChart2, Settings, LogOut, MessageSquare } from 'lucide-react';

const TeacherDashboard = () => {
    const attendanceData = [
  { name: 'Jan', rate: 85 }, { name: 'Feb', rate: 90 }, { name: 'Mar', rate: 88 },
  { name: 'Apr', rate: 95 }, { name: 'May', rate: 90 },
];

const performanceData = [
  { name: 'Jan', Avg: 70, Top: 88 }, { name: 'Feb', Avg: 75, Top: 90 },
];
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Welcome Back, Sanju!</h1>
        <p className="text-gray-500">Here's what's happening in your classes today - Saturday April 11</p>
      </div>

      {/* Stats Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: 'Total Classes', value: '4', sub: 'This Semester', color: 'text-blue-600' },
          { title: 'Total Students', value: '15', sub: 'vs last semester', color: 'text-purple-600' },
          { title: 'Avg Attendance', value: '86', sub: 'vs last month', color: 'text-green-600' },
          { title: 'Pending Tasks', value: '3', sub: 'vs Yesterday', color: 'text-orange-600' },
        ].map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-gray-600 font-medium">{stat.title}</div>
            <div className="text-xs text-gray-400 mt-1">{stat.sub}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
  {/* Attendance Chart */}
  <div className="bg-white p-6 rounded-2xl shadow-sm border">
    <h3 className="font-bold mb-4">Attendance overview</h3>
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={attendanceData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey="rate" stroke="#8884d8" fill="#8884d8" />
      </AreaChart>
    </ResponsiveContainer>
  </div>

  {/* Performance Chart */}
  <div className="bg-white p-6 rounded-2xl shadow-sm border">
    <h3 className="font-bold mb-4">Student Performance</h3>
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={performanceData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="Avg" fill="#82ca9d" />
        <Bar dataKey="Top" fill="#8884d8" />
      </BarChart>
    </ResponsiveContainer>
  </div>
</div>
      <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
    <h3 className="font-bold text-lg mb-6">Today's Timetable</h3>
    <div className="space-y-8">
      {/* Timetable Items */}
      {[
        { time: '8.00AM', duration: '1h', subject: 'Mathematics', room: 'Class 10-A Room 201', type: 'Lecture' },
      { time: '10.00AM', duration: '1h', subject: 'Advanced Algebra', room: 'Class 10-c Room 105', type: 'Lab' },
      { time: '12.00PM', duration: '30m', subject: 'Lunch Break', room: '', type: '' },
      { time: '1.00AM', duration: '1h', subject: 'Mathematics', room: 'Class 10-B Room 202', type: 'Lecture' },
      { time: '3.00AM', duration: '1h', subject: 'Statistics', room: 'Class 10-D Room 106', type: 'Lecture' },
    ].map((item, index) => (
      <div key={index} className="flex gap-6 relative">
        {/* Timeline line */}
        <div className="flex flex-wrap flex-col items-center">
          <div className="w-3 h-3 rounded-full bg-blue-500 border-2 border-white ring-2 ring-blue-100"></div>
          {index !== 4 && <div className="w-0.5 h-full bg-gray-200 mt-2"></div>}
        </div>

        {/* Content */}
        <div className="flex-1 pb-4">
          <div className="flex flex-wrap justify-between items-start">
            <div>
              <div className="font-bold text-gray-800">{item.time}</div>
              <div className="text-xs text-gray-400 font-medium">{item.duration}</div>
            </div>
            
            <div className="flex-1 ml-6 bg-gray-50 p-4 rounded-2xl border border-gray-100 flex justify-between items-center">
              <div>
                <h4 className="font-bold text-gray-800">{item.subject}</h4>
                <p className="text-sm text-gray-500">{item.room}</p>
              </div>
              {item.type && (
                <span className={`px-4 py-1 rounded-full text-xs font-semibold ${
                  item.type === 'Lecture' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'
                }`}>
                  {item.type}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
        

  {/* Recent Activity & Notifications (1 column) */}
  <div className="space-y-6 relative">
    {/* Recent Activity */}
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <h3 className="font-bold mb-4">Recent Activity</h3>
      <ul className="space-y-4 text-sm">
        <li className="flex gap-2">📌 <span className="text-gray-600">Emma Rodriguez submitted Assignment...</span></li>
        <li className="flex gap-2">📌 <span className="text-gray-600">Attendance marked for class 10-A</span></li>
      </ul>
    </div>

    {/* Notifications */}
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <h3 className="font-bold mb-4">Notifications</h3>
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="w-2 h-2 rounded-full bg-orange-400"></span>
          Isabella Davis Attendance below 70%
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          Parent teacher conference friday
        </div>
      </div>
    </div>
  </div>

    </div>
  );
};

export default TeacherDashboard;