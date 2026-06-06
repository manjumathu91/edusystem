import React, { useState } from 'react';
import { BookOpen, Save } from 'lucide-react';

const ExamsMarks = () => {
  const [activeUnit, setActiveUnit] = useState('Unit 3');
  const [activeClass, setActiveClass] = useState('Class 10 A');
  
  const tabs = [
    { id: 'Unit 1', label: 'Unit 1 - Algebra basics Feb 2026' },
    { id: 'Unit 2', label: 'Unit 2 - Linear Equations Mar 2026' },
    { id: 'Unit 3', label: 'Unit 3 - Quadratic Equations Apr 2026' }
  ];
  const getGradeColor = (grade) => {
  if (grade === 'Grade A+') return 'bg-green-500 text-white'; // பச்சை
  if (grade.includes('A')) return 'bg-blue-500 text-white';   // நீலம்
  if (grade.includes('B')) return 'bg-yellow-500 text-white'; // மஞ்சள்
  return 'bg-red-500 text-white';                           // சிவப்பு
};

  const schoolData = {
    'Class 10 A': {
      'Unit 1': [
        { id: 1, name: 'Raju', roll: 'STU-10A-001', math: 92, adv: 88, stat: 95, grade: 'Grade A+', score: 275 },
        { id: 2, name: 'Kalyani', roll: 'STU-10A-002', math: 89, adv: 91, stat: 86, grade: 'Grade A-', score: 266 },
        { id: 2, name: 'Aasha', roll: 'STU-10A-003', math: 80, adv: 80, stat: 85, grade: 'Grade B-', score: 245 },
        { id: 2, name: 'Kalyani', roll: 'STU-10A-004', math: 79, adv: 94, stat: 84, grade: 'Grade B-', score: 257 },
      ],
      'Unit 2': [
        { id: 1, name: 'Raju', roll: 'STU-10A-001', math: 89, adv: 98, stat: 99, grade: 'Grade A+', score: 286 },
        { id: 2, name: 'Kalyani', roll: 'STU-10A-002', math: 88, adv: 80, stat: 76, grade: 'Grade B-', score: 244 },
        { id: 2, name: 'Aasha', roll: 'STU-10A-003', math: 70, adv: 80, stat: 82, grade: 'Grade B-', score: 245 },
        { id: 2, name: 'Kalyani', roll: 'STU-10A-004', math: 89, adv: 90, stat: 82, grade: 'Grade A-', score: 261 },
      ],
      'Unit 3': [
        { id: 1, name: 'Raju', roll: 'STU-10A-001', math: 90, adv: 80, stat: 90, grade: 'Grade A-', score: 260 },
        { id: 2, name: 'Kalyani', roll: 'STU-10A-002', math: 89, adv: 91, stat: 86, grade: 'Grade A-', score: 266 },
        { id: 2, name: 'Aasha', roll: 'STU-10A-003', math: 80, adv: 80, stat: 85, grade: 'Grade B-', score: 245 },
        { id: 2, name: 'Kalyani', roll: 'STU-10A-004', math: 72, adv: 94, stat: 84, grade: 'Grade B-', score: 257 },
      ]
    },
    'Class 10 B': {
      'Unit 1': [
        { id: 3, name: 'Sofiya', roll: 'STU-10B-001', math: 78, adv: 82, stat: 95, grade: 'Grade B', score: 255 },
        { id: 4, name: 'latha', roll: 'STU-10B-002', math: 65, adv: 70, stat: 68, grade: 'Grade C', score: 203 },
      ],
      'Unit 2': [
        { id: 3, name: 'Sofiya', roll: 'STU-10B-001', math: 88, adv: 92, stat: 95, grade: 'Grade A', score: 275 },
        { id: 4, name: 'Latha', roll: 'STU-10B-002', math: 65, adv: 70, stat: 68, grade: 'Grade C', score: 203 },
      ],
      'Unit 3': [
        { id: 3, name: 'Sofiya', roll: 'STU-10B-001', math: 82, adv: 85, stat: 88, grade: 'Grade B+', score: 255 },
        { id: 4, name: 'Latha', roll: 'STU-10B-002', math: 70, adv: 72, stat: 75, grade: 'Grade B', score: 217 },
      ]
    }
  };

  const handlePublish = () => {
    alert(`${activeUnit} marks for ${activeClass} published successfully!`);
  };

  // இங்கே தான் சரியான டேட்டாவை எடுக்கிறோம்
  const currentStudents = schoolData[activeClass]?.[activeUnit] || [];

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900">Exam Marks</h2>
          <p className="text-gray-500 text-sm">Enter marks and track student performance</p>
        </div>
        <button onClick={handlePublish} className="bg-[#5434D6] text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:bg-[#462bb8] transition flex items-center gap-2">
          <Save size={18} /> Publish Marks
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[ { label: 'Average score', val: '238/300' }, { label: 'Highest score', val: '285/300' }, { label: 'Pass Rate', val: '88%' } ].map((card, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <BookOpen size={20} className="text-[#5434D6] mb-3" />
            <h3 className="text-3xl font-bold">{card.val}</h3>
            <p className="text-gray-500 text-sm">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        {tabs.map((tab) => (
          <button 
            key={tab.id} 
            onClick={() => setActiveUnit(tab.id)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition ${activeUnit === tab.id ? 'bg-[#5434D6] text-white' : 'bg-white text-gray-600 border border-gray-200'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <h3 className="text-xl font-bold">Marks Entry {activeClass} ({activeUnit})</h3>
          
          <select 
            value={activeClass} 
            onChange={(e) => setActiveClass(e.target.value)}
            className="bg-gray-50 px-4 py-3 rounded-xl border font-semibold text-gray-700 outline-none"
          >
            <option>Class 10 A</option>
            <option>Class 10 B</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="text-gray-400 text-xs uppercase border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Mathematics</th>
                <th className="px-6 py-4">Adv Algebra</th>
                <th className="px-6 py-4">Statitics</th>
                <th className="px-6 py-4">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {/* இங்கே students.map என்பதற்கு பதிலாக currentStudents.map என்று மாற்றியுள்ளேன் */}
              {currentStudents.length > 0 ? (
                currentStudents.map((stu) => (
                  <tr key={stu.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-bold">{stu.name}</div>
                      <div className="text-xs text-gray-400">{stu.roll}</div>
                    </td>
                    <td className="px-6 py-4"><span className="bg-purple-50 text-purple-600 px-3 py-1 rounded-lg font-bold">{stu.math}</span></td>
                    <td className="px-6 py-4"><span className="bg-purple-50 text-purple-600 px-3 py-1 rounded-lg font-bold">{stu.adv} </span></td>
                    <td className="px-6 py-4"><span className="bg-purple-50 text-purple-600 px-3 py-1 rounded-lg font-bold">{stu.stat}</span></td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-sm mb-1px-2 py-1 rounded-lg w-fit text-center"
                      style={{
    backgroundColor: stu.grade === 'Grade A+' ? '#22c55e' : 
                     stu.grade.includes('A') ? '#3b82f6' : 
                     stu.grade.includes('B') ? '#eab308' : 
                     '#ef4444',
    color: 'white'
  }}
>
  {stu.grade}
</div>       
                      <div className="text-xs text-gray-400 mt-1">{stu.score}/300</div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-4 text-center text-gray-500">No records found for this selection</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExamsMarks;