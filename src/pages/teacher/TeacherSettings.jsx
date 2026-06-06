import React,{ useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Save } from 'lucide-react';

const Settings = () => {
  const navigate = useNavigate();
  const [fields, setFields] = useState([
    { id: 'fullName', label: 'Full Name', value: 'Ms. Sarah Johnson' },
    { id: 'email', label: 'Email Address', value: 'sarah@example.com' },
    { id: 'phone', label: 'Phone number', value: '+91 9876543210' },
    { id: 'subject', label: 'Subject', value: 'Mathematics' },
    { id: 'department', label: 'Department', value: 'Science & Mathematics' }
  ]);

  // 2. பேஜ் லோட் ஆகும்போது சேமித்த டேட்டாவை எடுக்கும்
  useEffect(() => {
    const saved = localStorage.getItem('teacherProfile');
    if (saved) setFields(JSON.parse(saved));
  }, []);

  // 3. இன்புட் மாறும்போது அப்டேட் செய்யும் பங்க்ஷன்
  const handleInputChange = (index, newValue) => {
    const updatedFields = [...fields];
    updatedFields[index].value = newValue;
    setFields(updatedFields);
  };

  // 4. சேவ் பட்டன் லாஜிக்
  const handleSave = () => {
    localStorage.setItem('teacherProfile', JSON.stringify(fields));
    alert("Profile saved successfully!");
  };

  const handleLogout = () => {
    // இங்கே தேவைப்பட்டால் Auth டோக்கனை நீக்கும் லாஜிக் சேர்க்கலாம்
    navigate('/login'); 
  };

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900">Settings</h2>
          <p className="text-gray-500">Manage your account preferences and profile</p>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 bg-white px-6 py-3 rounded-xl border border-gray-200 font-semibold text-gray-700 hover:bg-gray-50 transition shadow-sm"
        >
          <LogOut size={18} /> Log Out
        </button>
      </div>

      {/* Profile Section */}
      <div className="p-8 bg-gray-50 min-h-screen">
      <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm mb-8">
        <h3 className="text-xl font-bold mb-6">Profile Settings</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {fields.map((field, index) => (
            <div key={field.id} className={field.id === 'department' ? 'md:col-span-2' : ''}>
              <label className="block text-sm font-semibold text-gray-700 mb-2">{field.label}</label>
              <input 
                value={field.value}
                onChange={(e) => handleInputChange(index, e.target.value)}
                className="w-full p-3 bg-gray-50 rounded-xl border border-gray-100 outline-none focus:border-indigo-500" 
              />
            </div>
          ))}
        </div>
        </div>

        <button 
          onClick={handleSave}
          className="mt-8 flex items-center gap-2 bg-[#5434D6] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#462bb8] transition"
        >
          <Save size={18} /> Save Changes
        </button>
      </div>
      {/* Notification Section */}
      <div className="bg-white p-6 md:p-8 rounded-[32px] border border-gray-100 shadow-sm">
        <h3 className="text-xl font-bold mb-6">Notification</h3>
        {['Assignment Submissions', 'Attendance Alerts', 'New Messages', 'Grade Approvals'].map((item) => (
          <div key={item} className="flex justify-between items-center py-4 border-b last:border-0">
            <div>
              <p className="font-semibold text-gray-800">{item}</p>
              <p className="text-xs text-gray-400">Get notified when students {item.toLowerCase()}</p>
            </div>
            <div className="w-12 h-6 bg-purple-600 rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


export default Settings;