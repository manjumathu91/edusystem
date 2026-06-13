import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { CheckCircle, XCircle } from 'lucide-react';

const Attendance = () => {
  const [date, setDate] = useState(new Date());
  const [selectedMonth, setSelectedMonth] = useState('current');
  const [attendanceStatus, setAttendanceStatus] = useState({});

  // 1. காலண்டர் புள்ளி லாஜிக் (எந்த மாதமானாலும் சனி/ஞாயிறு தவிர்த்து Present)
  useEffect(() => {
    const status = {};
    const year = 2026;
    // ஜூன் என்றால் 5, மே என்றால் 4
    const month = selectedMonth === 'current' ? 5 : 4; 
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(year, month, i);
      if (d.getDay() !== 0 && d.getDay() !== 6) {
        const dateStr = d.toISOString().split('T')[0];
        status[dateStr] = 'present';
      }
    }
    // சில நாட்கள் absent என மாற்றலாம்
    status[`${year}-${String(month + 1).padStart(2, '0')}-10`] = 'absent';
    setAttendanceStatus(status);
  }, [selectedMonth]);

  // 2. Detailed History டேட்டா
  const historyData = {
    current: [
      { date: 'June 12, 2026', status: 'Present', remarks: '-' },
      { date: 'June 10, 2026', status: 'Absent', remarks: 'Sick Leave' },
      { date: 'June 09, 2026', status: 'Present', remarks: '-' },
    ],
    last: [
      { date: 'May 15, 2026', status: 'Present', remarks: '-' },
      { date: 'May 10, 2026', status: 'Absent', remarks: 'Medical' },
      { date: 'May 05, 2026', status: 'Present', remarks: '-' },
    ]
  };

  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const formattedDate = date.toISOString().split('T')[0];
      if (attendanceStatus[formattedDate] === 'present') return <div className="w-1.5 h-1.5 bg-green-500 rounded-full mx-auto mt-1"></div>;
      if (attendanceStatus[formattedDate] === 'absent') return <div className="w-1.5 h-1.5 bg-red-500 rounded-full mx-auto mt-1"></div>;
    }
    return null;
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Attendance Overview</h1>

      {/* மே/ஜூன் பட்டன்கள் */}
      <div className="flex gap-4 mb-6">
        <button onClick={() => setSelectedMonth('current')} className={`px-6 py-2 rounded-xl font-bold ${selectedMonth === 'current' ? 'bg-blue-600 text-white' : 'bg-white border'}`}>June 2026</button>
        <button onClick={() => setSelectedMonth('last')} className={`px-6 py-2 rounded-xl font-bold ${selectedMonth === 'last' ? 'bg-blue-600 text-white' : 'bg-white border'}`}>May 2026</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <Calendar onChange={setDate} value={date} tileContent={tileContent} className="w-full border-none" />
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-4 bg-green-100 rounded-2xl text-green-600"><CheckCircle /></div>
            <div><p className="text-gray-500 text-sm">Total Present</p><p className="text-2xl font-bold">22 Days</p></div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-4 bg-red-100 rounded-2xl text-red-600"><XCircle /></div>
            <div><p className="text-gray-500 text-sm">Total Absent</p><p className="text-2xl font-bold">2 Days</p></div>
          </div>
        </div>
      </div>

      {/* Detailed History Table */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mt-8">
        <h3 className="text-lg font-bold mb-4">Detailed History</h3>
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-400 text-sm border-b"><th className="pb-3">Date</th><th className="pb-3">Status</th><th className="pb-3">Remarks</th></tr>
          </thead>
          <tbody>
            {historyData[selectedMonth].map((item, index) => (
              <tr key={index} className="border-b last:border-none">
                <td className="py-4">{item.date}</td>
                <td className={`py-4 font-medium ${item.status === 'Present' ? 'text-green-600' : 'text-red-600'}`}>{item.status}</td>
                <td className="py-4 text-gray-500">{item.remarks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;