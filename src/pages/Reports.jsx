import React, { useState } from 'react';
import { Download, TrendingUp, Award, Users, AlertCircle, DollarSign, UserCheck } from 'lucide-react';
import { 
  BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, 
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import * as XLSX from 'xlsx';

const Reports = () => {
  const [activeTab, setActiveTab] = useState('Academic');

  // சார்ட் டேட்டாக்கள்
  const academicBarData = [{ name: 'Math', value: 80 }, { name: 'Eng', value: 75 }, { name: 'His', value: 65 }, { name: 'Art', value: 90 }, { name: 'PE', value: 95 }, { name: 'Sci', value: 82 }];
  const academicStackedData = [{ name: 'G3', pass: 95, fail: 5 }, { name: 'G4', pass: 90, fail: 10 }, { name: 'G5', pass: 92, fail: 8 }, { name: 'G6', pass: 85, fail: 15 }, { name: 'G7', pass: 88, fail: 12 }, { name: 'G8', pass: 94, fail: 6 }];
  const financialBarData = [{ name: 'Jan', value: 40 }, { name: 'Feb', value: 65 }, { name: 'Mar', value: 45 }, { name: 'Apr', value: 90 }, { name: 'May', value: 45 }, { name: 'Jun', value: 60 }, { name: 'Jul', value: 55 }, { name: 'Aug', value: 85 }];
  const financialPieData = [{ name: 'Tuition', value: 600 }, { name: 'Transport', value: 200 }, { name: 'Activity', value: 150 }, { name: 'Library', value: 100 }];
  const attendanceAreaData = [{ name: 'Aug', students: 90, staff: 95 }, { name: 'Sep', students: 88, staff: 92 }, { name: 'Oct', students: 92, staff: 94 }, { name: 'Nov', students: 85, staff: 88 }, { name: 'Dec', students: 78, staff: 82 }, { name: 'Jan', students: 95, staff: 96 }];
  const attendanceDonutData = [{ name: 'Present', value: 70 }, { name: 'Absent', value: 10 }, { name: 'Late', value: 10 }, { name: 'Excuse', value: 10 }];
  const attendanceClassData = [{ name: 'G3', value: 95 }, { name: 'G4', value: 90 }, { name: 'G5', value: 92 }, { name: 'G6', value: 91 }, { name: 'G7', value: 85 }, { name: 'G8', value: 93 }];
  const weeklyDistributionData = [{ name: 'Mon', p: 45 }, { name: 'Tue', p: 55 }, { name: 'Wed', p: 75 }, { name: 'Thu', p: 60 }, { name: 'Fri', p: 85 }, { name: 'Sat', p: 70 }, { name: 'Sun', p: 80 }];
  const COLORS = ['#8b5cf6', '#f472b6', '#22d3ee', '#fbbf24'];

  const tabData = {
    'Academic': { stats: [{ title: 'Overall Average', val: '81.2%', icon: TrendingUp, color: 'border-blue-500' }, { title: 'Pass Rate', val: '92.6%', icon: Award, color: 'border-blue-500' }, { title: 'Top Performer', val: 'Olivia W.', icon: Users, color: 'border-blue-500' }, { title: 'Risk students', val: '14', icon: AlertCircle, color: 'border-blue-500' }], chart1: "Subject Wise Average performance", chart2: "Pass/Fail rate by grade" },
    'Financial': { stats: [{ title: 'Total Collected', val: '$525k', icon: DollarSign, color: 'border-teal-500' }, { title: 'Pending dues', val: '$48k', icon: AlertCircle, color: 'border-yellow-500' }, { title: 'Overdue Amounts', val: '$25k', icon: TrendingUp, color: 'border-red-500' }], chart1: "Monthly collection Fee 2026", chart2: "Fee by Category" },
    'Attendance': { stats: [{ title: 'Overall Attendance', val: '91.2%', icon: UserCheck, color: 'border-blue-500' }, { title: 'Present Rate', val: '75%', icon: Award, color: 'border-blue-500' }, { title: 'Absent Rate', val: '12%', icon: AlertCircle, color: 'border-red-500' }, { title: 'Late Arrivals', val: '8%', icon: TrendingUp, color: 'border-yellow-500' }], chart1: "Monthly Attendance Students vs Staff", chart2: "Attendance breakdown" }
  };
  const handleExport = () => {
  let dataToExport = [];
  let fileName = "Reports.xlsx";

  // எந்த டேப் தேர்ந்தெடுக்கப்பட்டிருக்கிறதோ அதற்கு ஏற்ப டேட்டாவை எடுக்கும்
  if (activeTab === 'Academic') {
    dataToExport = tabData.Academic.stats;
    fileName = "Academic_Reports.xlsx";
  } else if (activeTab === 'Financial') {
    dataToExport = tabData.Financial.stats;
    fileName = "Financial_Reports.xlsx";
  } else if (activeTab === 'Attendance') {
    dataToExport = tabData.Attendance.stats;
    fileName = "Attendance_Reports.xlsx";
  }

  const worksheet = XLSX.utils.json_to_sheet(dataToExport);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, activeTab);
  XLSX.writeFile(workbook, fileName);
};

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex flex-wrap justify-between mb-8">
        <div><h1 className="text-2xl font-bold text-gray-900">Report & Analysis</h1><p className="text-gray-500 text-sm">Reports, notifications and attendance</p>
        </div>
        <button  onClick={handleExport} className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-xl border shadow-sm text-sm font-semibold"><Download size={16} /> Export Excel</button>
      </div>

      <div className="flex flex-wrap gap-2 mb-8 bg-white p-1 rounded-2xl w-fit border shadow-sm">
        {['Academic', 'Financial', 'Attendance'].map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-2.5 rounded-xl font-semibold text-sm ${activeTab === tab ? 'bg-blue-50 text-blue-600' : 'text-gray-500'}`}>{tab} Reports</button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {tabData[activeTab].stats.map((card, i) => (
          <div key={i} className={`bg-white p-6 rounded-3xl border-l-4 ${card.color} shadow-sm`}>
            <card.icon size={22} className="text-gray-400 mb-3" />
            <p className="text-2xl font-bold">{card.val}</p>
            <p className="text-sm text-gray-600">{card.title}</p>
          </div>
        ))}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-3xl border shadow-sm h-80">
          <h3 className="font-bold mb-6">{tabData[activeTab].chart1}</h3>
          <ResponsiveContainer width="100%" height="70%">
            {activeTab === 'Attendance' ? (
              <AreaChart data={attendanceAreaData}><XAxis dataKey="name" /><Tooltip /><Area type="monotone" dataKey="students" fill="#8b5cf6" stroke="#8b5cf6" /><Area type="monotone" dataKey="staff" fill="#fbbf24" stroke="#fbbf24" /></AreaChart>
            ) : (
              <BarChart data={activeTab === 'Financial' ? financialBarData : academicBarData}><XAxis dataKey="name" /><Tooltip /><Bar dataKey="value" fill="#8b5cf6" radius={[10, 10, 0, 0]} /></BarChart>
            )}
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-8 rounded-3xl border shadow-sm h-80">
          <h3 className="font-bold mb-6">{tabData[activeTab].chart2}</h3>
          <ResponsiveContainer width="100%" height="70%">
            {activeTab === 'Academic' ? (
              <BarChart data={academicStackedData}><XAxis dataKey="name" /><Tooltip /><Bar dataKey="pass" stackId="a" fill="#8b5cf6" /><Bar dataKey="fail" stackId="a" fill="#f87171" /></BarChart>
            ) : (
              <PieChart><Pie data={activeTab === 'Financial' ? financialPieData : attendanceDonutData} innerRadius={60} outerRadius={80} dataKey="value">{COLORS.map((c, i) => <Cell key={i} fill={c} />)}</Pie><Tooltip /><Legend /></PieChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Attendance Bottom Charts */}
      {activeTab === 'Attendance' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="bg-white p-8 rounded-3xl border shadow-sm h-80">
            <h3 className="font-bold mb-6">Attendance Rate by class</h3>
            <ResponsiveContainer width="100%" height="70%">
              <BarChart data={attendanceClassData}><XAxis dataKey="name" /><Tooltip /><Bar dataKey="value" fill="#8b5cf6" radius={[10, 10, 0, 0]} /></BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white p-8 rounded-3xl border shadow-sm h-80">
            <h3 className="font-bold mb-6">Weekly Attendance distribution</h3>
            <ResponsiveContainer width="100%" height="70%">
              <AreaChart data={weeklyDistributionData}><XAxis dataKey="name" /><Tooltip /><Area type="monotone" dataKey="p" fill="#c4b5fd" stroke="#8b5cf6" /></AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};
export default Reports;