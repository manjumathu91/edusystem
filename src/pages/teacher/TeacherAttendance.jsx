import React, { useState } from 'react';
import { CalendarDays, ChevronDown, Check, X, Clock, Users, Save } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// ChartJS ஐ ரிஜிஸ்டர் செய்யவும்
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Attendance = () => {
   const [students, setStudents] = useState([
    { id: 1, name: 'Lokesh', roll: '01', status: 'present', initial: 'A' },
    { id: 2, name: 'Rohul', roll: '02', status: 'absent', initial: 'D' },
    { id: 3, name: 'Yamuna', roll: '03', status: 'present', initial: 'E' },
    { id: 4, name: 'Chithra', roll: '04', status: 'late', initial: 'J' },
    { id: 5, name: 'Priya ', roll: '05', status: 'present', initial: 'P' },
    { id: 6, name: 'Mano', roll: '06', status: 'present', initial: 'M' },
  ]);

  const updateStatus = (id, status) => {
    setStudents(students.map(s => s.id === id ? { ...s, status } : s));
  };
  const handleSaveAttendance = () => {
  // இங்கே உங்கள் API கால் செய்யலாம்
  console.log("Saving Attendance for:", students);
  
  // டேட்டா சேமிக்கப்பட்டதை உறுதிப்படுத்த ஒரு அலர்ட் (Alert)
  alert("Attendance saved successfully!");
};
  // --- சார்ட் கன்ஃபிகரேஷன் (Chart Configuration) ---
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          pointStyle: 'rectRounded',
          boxWidth: 8,
          boxHeight: 8,
          padding: 20,
          font: { size: 12, family: 'Inter, sans-serif' },
        },
      },
      title: { display: false },
      tooltip: {
        backgroundColor: '#fff',
        titleColor: '#1f2937',
        bodyColor: '#4b5563',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 12,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: { stepSize: 20, font: { size: 11, color: '#9ca3af' } },
        grid: { borderDash: [5, 5], color: '#f3f4f6' },
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 12, color: '#4b5563', weight: '500' } },
      },
    },
  };

  const labels = ['Jan', 'Feb', 'Mar', 'Apr'];
  const data = {
    labels,
    datasets: [
      {
        label: 'Present',
        data: [92, 85, 96, 92],
        backgroundColor: '#8B5CF6', // Purple
        borderRadius: 6,
        barThickness: 12,
      },
      {
        label: 'Absent',
        data: [8, 15, 4, 8],
        backgroundColor: '#F87171', // Red
        borderRadius: 6,
        barThickness: 12,
      },
    ],
  };
  // ------------------------------------------------

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      
      {/* 1. ஹெடர் மற்றும் Save பட்டன் (Figma-வில் இருப்பது போல) */}
      <div className="flex flex-wrap items-center justify-between mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Attendance Marking</h2>
        <button onClick={handleSaveAttendance} className="flex items-center gap-2.5 bg-[#5434D6] text-white px-7 py-3 rounded-xl font-semibold shadow-lg shadow-[#5434D6]/20 hover:bg-[#462bb8] transition active:scale-95">
          <Save size={20} />
          Save Attendance
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[2fr,1.2fr] gap-8">
        
        {/* இடது பக்கம்: Attendance Marking List */}
        <div className="space-y-8">
          
          {/* பில்டர்கள் (Filters) */}
          <div className="flex flex-wrap items-center gap-4 bg-white p-2 rounded-2xl border border-gray-100 shadow-inner shadow-gray-50">
            <div className="relative group">
    <button className="flex items-center gap-2 bg-gray-50 px-5 py-3 rounded-xl border border-gray-100 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition">
      Class 10-A Mathematics 
      <ChevronDown size={18} className="text-gray-400 group-hover:rotate-180 transition-transform" />
    </button>
    {/* Dropdown Menu List */}
    <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-xl z-50 hidden group-hover:block">
      <div className="p-2">
        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">Class 10-A Mathematics</a>
        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">Class 10-B Mathematics</a>
        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">Class 10-C Advanced Algebra</a>
        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">Class 10-D Statistics</a>
      </div>
    </div>
  </div>
            <button className="flex items-center gap-2.5 bg-gray-50 px-5 py-3 rounded-xl border border-gray-100 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition">
              <CalendarDays size={18} className="text-blue-500" /> Today, Apr 26 <ChevronDown size={18} className="text-gray-400" />
            </button>
            <div className="flex-1 text-right pr-4 text-sm font-semibold text-gray-500 flex items-center justify-end gap-1.5">
              <Users size={16} />
              32 Students
            </div>
          </div>

          {/* ஸ்டூடண்ட் லிஸ்ட் (Student List) */}
          <div className="bg-white p-7 rounded-[32px] border border-gray-100 shadow-sm space-y-3">
            {students.map((stu) => (
              <div key={stu.id} className="flex flex-wrap items-center justify-between p-4 rounded-2xl hover:bg-gray-50 transition border border-transparent hover:border-gray-100">
                <div className="flex  items-center gap-4">
                  <div className="w-12 h-12 bg-[#F3F1FF] rounded-full flex items-center justify-center font-bold text-[#5434D6] text-xl">
                    {stu.initial}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{stu.name}</p>
                    <p className="text-xs text-gray-400 font-medium tracking-wide">Roll No: {stu.roll}</p>
                  </div>
                </div>

                <div className="flex  flex-wrap gap-2.5">
                  <button 
                    onClick={() => updateStatus(stu.id, 'present')}
                    className={`flex items-center gap-1.5 px-6 py-3 rounded-full font-semibold text-sm transition ${stu.status === 'present' ? 'bg-[#EBFDF5] text-[#10B981]' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    {stu.status === 'present' && <Check size={16} />} Present
                  </button>
                  <button 
                    onClick={() => updateStatus(stu.id, 'absent')}
                    className={`flex items-center gap-1.5 px-6 py-3 rounded-full font-semibold text-sm transition ${stu.status === 'absent' ? 'bg-[#FEF2F2] text-[#EF4444]' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    {stu.status === 'absent' && <X size={16} />} Absent
                  </button>
                  <button 
                    onClick={() => updateStatus(stu.id, 'late')}
                    className={`flex items-center gap-1.5 px-6 py-3 rounded-full font-semibold text-sm transition ${stu.status === 'late' ? 'bg-[#FFFBEB] text-[#F59E0B]' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    {stu.status === 'late' && <Clock size={16} />} Late
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. வலது பக்கம்: Monthly Analytics (Chart) */}
        <div className="space-y-8">
          <div className="bg-white p-4 md:p-8 rounded-[32px] border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg md:text-xl font-bold text-gray-900">Monthly Analytics</h3>
            </div>
            
            <div className="relative w-full h-48 md:h-64">
              <Bar options={options} data={data} />
            </div>

            <div className="space-y-4 pt-6 border-t border-gray-100">
              {[
                { class: 'Class 10-A', percentage: 92 },
                { class: 'Class 10-B', percentage: 96 },
                { class: 'Class 10-C', percentage: 85 },
                { class: 'Class 10-D', percentage: 96 },
              ].map((item) => (
                <div key={item.class} className="flex items-center justify-between gap-4">
                  <span className="text-sm font-semibold text-gray-700 w-24">{item.class}</span>
                  <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#8B5CF6] rounded-full" 
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-gray-900 w-12 text-right">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;