import React,{ useState } from 'react';
import { CalendarDays, Star, Bell, CreditCard, ShieldCheck, User } from 'lucide-react';

const ParentDashboard = () => {
    const [showModal, setShowModal] = useState(false);
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Hello, Mathu!</h1>
        <p className="text-gray-500">Here's how Sanjay is doing this semester.</p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Attendance Card */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-500 p-6 rounded-3xl text-white shadow-lg transform transition hover:scale-105 duration-300">
          <CalendarDays size={32} className="mb-4 text-blue-100" />
          <h3 className="text-lg font-medium">Attendance</h3>
          <p className="text-4xl font-bold mt-2">92%</p>
          <p className="text-blue-100 text-sm mt-1">Excellent consistency!</p>
        </div>

        {/* Performance Card */}
        <div className="bg-gradient-to-br from-purple-600 to-purple-500 p-6 rounded-3xl text-white shadow-lg">
          <Star size={32} className="mb-4 text-purple-100" />
          <h3 className="text-lg font-medium">Current Grade</h3>
          <p className="text-4xl font-bold mt-2">Grade A</p>
          <p className="text-purple-100 text-sm mt-1">Top of the class</p>
        </div>

        {/* Fee Alert Card */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-2 text-yellow-600">
            <CreditCard size={24} />
            <span className="font-bold text-gray-800">Pending Payment</span>
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-800 mt-2">₹5,000</p>
            <p className="text-sm text-gray-500">Due: June 30, 2026</p>
          </div>
          <button onClick={() => setShowModal(true)} className="w-full mt-4 bg-gray-900 text-white py-2 rounded-xl text-sm font-semibold hover:bg-black transition">
            Pay Now
          </button>
        </div>
      </div>

<div className="flex gap-4 mt-4">
  <div className="flex-1 bg-white/20 p-3 rounded-xl">
    <p className="text-xs">Present</p>
    <p className="font-bold">22 Days</p>
  </div>
  <div className="flex-1 bg-white/20 p-3 rounded-xl">
    <p className="text-xs">Absent</p>
    <p className="font-bold">2 Days</p>
  </div>
</div>
      {/* Notifications Section */}
      <div className="mt-8 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Bell className="text-gray-400" /> Important Updates
        </h2>
        
        {/* Notice Item */}
        <div className="flex gap-4 p-4 bg-green-50 rounded-2xl border border-green-100 items-start">
          <ShieldCheck className="text-green-600 mt-1" size={24} />
          <div>
            <p className="font-semibold text-green-900">Parent-Teacher Meeting</p>
            <p className="text-sm text-green-700">Scheduled for June 20th, 2026 at 10:00 AM. Please make sure to attend.</p>
          </div>
        </div>
      </div>
      {showModal && (
  <div className="fixed inset-0  backdrop-blur-sm flex items-center justify-center p-4 z-50">
    <div className="bg-white p-8 rounded-3xl max-w-md w-full shadow-2xl">
      <h2 className="text-2xl font-bold mb-2">Complete Payment</h2>
      <p className="text-gray-500 mb-6">You are paying <span className="font-bold text-gray-800">₹5,000</span> for Term 1 Fees.</p>
      
      <div className="space-y-4">
        {/* Payment Options */}
        <div className="border-2 border-blue-600 p-4 rounded-2xl bg-blue-50 cursor-pointer">
          <p className="font-bold text-blue-900">UPI / Google Pay</p>
          <p className="text-xs text-blue-700">Instant & Secure</p>
        </div>
        <div className="border border-gray-200 p-4 rounded-2xl hover:border-blue-300 cursor-pointer">
          <p className="font-bold">Credit / Debit Card</p>
          <p className="text-xs text-gray-500">Visa, Mastercard, RuPay</p>
        </div>
      </div>

      <div className="mt-8 flex gap-3">
        <button onClick={() => setShowModal(false)} className="flex-1 bg-gray-100 py-3 rounded-xl font-semibold" onClick={() => setShowModal(false)}>Cancel</button>
        <button onClick={() => alert("Payment Processing...")} className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700">Proceed to Pay</button>
      </div>
    </div>
  </div>
)}
    </div>
    
  );
};

export default ParentDashboard;