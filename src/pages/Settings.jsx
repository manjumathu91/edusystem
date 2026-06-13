import React, { useState,useEffect } from 'react';
import { Upload, Save, Eye } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('School Profile');
  const tabs = ['School Profile', 'Roles & permission', 'Academic Year', 'Integration'];
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [permissions, setPermissions] = useState({
    Dashboard: { Admin: true, Teacher: true, Staff: true, Parent: true },
    'User Management': { Admin: true, Teacher: false, Staff: false, Parent: false },
    Academic: { Admin: true, Teacher: true, Staff: false, Parent: false },
    Attendance: { Admin: true, Teacher: true, Staff: true, Parent: false },
    Fees: { Admin: true, Teacher: false, Staff: true, Parent: true },
    Reports: { Admin: true, Teacher: true, Staff: false, Parent: false },
    Documents: { Admin: true, Teacher: true, Staff: true, Parent: true },
  });
  const [academicYears, setAcademicYears] = useState([
  { id: 1, year: '2025-2026', range: '2025/08/01 - 2026/06/30', status: 'Current', color: 'bg-green-100 text-green-700' },
  { id: 2, year: '2024-2025', range: '2024/08/01 - 2025/06/30', status: 'Past', color: 'bg-gray-100 text-gray-500' },
]);
  const handleAddYear = () => {
  // கடைசி வருடம் என்னவென்று கண்டுபிடித்து, அதிலிருந்து அடுத்த வருடத்தை உருவாக்குங்கள்
  const lastYear = academicYears[0]; // லிஸ்ட்டில் முதலாவதாக இருப்பது லேட்டஸ்ட் வருடம்
  const nextYearStart = parseInt(lastYear.year.split('-')[1]); // 2026
  const nextYearEnd = nextYearStart + 1; // 2027
  
  const newYear = {
    id: Date.now(), // ஒவ்வொரு முறையும் புது ID
    year: `${nextYearStart}-${nextYearEnd}`, // டைனமிக்காக வருடம் மாறும்
    range: `${nextYearStart}/08/01 - ${nextYearEnd}/06/30`,
    status: 'Upcoming',
    color: 'bg-blue-100 text-blue-700'
  };
  
  setAcademicYears([newYear, ...academicYears]); // புதிய வருடத்தை முன்னால் சேர்க்கும்
};
 const [schoolProfile, setSchoolProfile] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    address: ''
  });

  useEffect(() => {
    const savedData = localStorage.getItem('schoolProfile');
    if (savedData) {
      setSchoolProfile(JSON.parse(savedData));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSchoolProfile(prev => ({ ...prev, [name]: value }));
  };
  const modules = ['Dashboard', 'User Management', 'Academic', 'Attendance', 'Fees', 'Reports', 'Documents'];

  const togglePermission = (module, role) => {
    setPermissions(prev => ({
      ...prev,
      [module]: { ...prev[module], [role]: !prev[module][role] }
    }));
  };
  // இந்த பங்க்ஷனை உங்க கோடுல சேர்த்துடுங்க
  const handleSave = () => {
  const newErrors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // 1. Validation
  if (!emailRegex.test(schoolProfile.email)) {
    newErrors.email = "Invalid email format!";
  }
  if (schoolProfile.phone.length < 10) {
    newErrors.phone = "Phone number must be 10 digits!";
  }

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  // 2. Saving Process
  setErrors({});
  setIsSaving(true);

  try {
    const settingsData = {
      profile: schoolProfile,
      permissions: permissions,
      updatedAt: new Date().toLocaleString()
    };
    
    localStorage.setItem('edusmart_settings', JSON.stringify(settingsData));
    
    setTimeout(() => {
      setIsSaving(false);
      alert("Settings saved successfully!");
    }, 1500);

  } catch (error) {
    console.error("Error saving data:", error);
    setIsSaving(false);
    alert("Failed to save settings. Please try again.");
  }
};
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-1">Settings</h1>
      <p className="text-gray-500 mb-6">Configure school profile, permission and integration</p>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-xl border border-gray-200 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
              activeTab === tab ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm max-w-4xl">
        {activeTab === 'School Profile' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">School Profile</h2>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex flex-col items-center justify-center border border-dashed border-gray-300">
                <Upload size={24} className="text-gray-400" />
              </div>
              <div>
                <p className="font-semibold">Upload Logo</p>
                <p className="text-xs text-gray-400">PNG or JPG max 2MB</p>
              </div>
            </div>
            {/* Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* School Name */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">School Name</label>
          <input type="text"name="name" value={schoolProfile.name} onChange={handleChange} placeholder="Lincoin Academy" className="p-3 border rounded-xl outline-none focus:border-blue-500" />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input type="email"name="email" value={schoolProfile.email} onChange={handleChange} placeholder="hfdauiskf2@gmial.com" className="p-3 border rounded-xl outline-none focus:border-blue-500" />
          {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Phone</label>
          <input type="text"name="phone" value={schoolProfile.phone} onChange={handleChange} placeholder="8493208402q" className="p-3 border rounded-xl outline-none focus:border-blue-500" />
          {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
        </div>

        {/* Website */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Website</label>
          <input type="text"name="website" value={schoolProfile.website} onChange={handleChange} placeholder="WWW.lincoinacademy.edu" className="p-3 border rounded-xl outline-none focus:border-blue-500" />
        </div>

        {/* Address */}
        <div className="flex flex-col gap-2 col-span-full">
          <label className="text-sm font-medium text-gray-700">Address</label>
          <input type="text"name="address" value={schoolProfile.address} onChange={handleChange} placeholder="123 Education Drive, Springfield, IL 628501" className="p-3 border rounded-xl outline-none focus:border-blue-500" />
        </div>
      </div>

      {/* Save Button */}
      <div className="mt-8">
        <button onClick={handleSave} disabled={isSaving} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
          {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  )}

        {activeTab === 'Roles & permission' && (
          <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-gray-400 text-xs uppercase">
              <th className="pb-4 font-medium">Modules</th>
              <th className="pb-4 font-medium text-center">Admin</th>
              <th className="pb-4 font-medium text-center">Teacher</th>
              <th className="pb-4 font-medium text-center">Staff</th>
              <th className="pb-4 font-medium text-center">Parent</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {modules.map((mod) => (
              <tr key={mod} className="hover:bg-gray-50">
                <td className="py-4 font-semibold text-gray-700">{mod}</td>
                {['Admin', 'Teacher', 'Staff', 'Parent'].map((role) => (
                  <td key={role} className="py-4 text-center">
                    <button
                      onClick={() => togglePermission(mod, role)}
                      className={`w-12 h-6 rounded-full transition-colors relative ${
                        permissions[mod][role] ? 'bg-blue-600' : 'bg-gray-200'
                      }`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                        permissions[mod][role] ? 'left-7' : 'left-1'
                      }`} />
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    
        )}

        {activeTab === 'Academic Year' && (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <div>
        <h2 className="text-xl font-bold">Academic Years</h2>
        <p className="text-gray-500 text-sm">Manage school academic year calendar</p>
      </div>
      <button onClick={handleAddYear} className="bg-blue-600 text-white px-6 py-2 rounded-xl flex items-center gap-2 hover:bg-blue-700">
        + Add Year
      </button>
    </div>

    {/* Academic Year List */}
    <div className="space-y-4">
      {academicYears.map((item) => (
    <div key={item.id} className="flex flex-wrap items-center justify-between p-5 border rounded-2xl border-gray-200">
          <div className="flex items-center gap-4">
            <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
              {/* Icon Placeholder */}
              🎓 
            </div>
            <div>
              <p className="font-bold text-lg">{item.year}</p>
              <p className="text-sm text-gray-500">{item.range}</p>
            </div>
          </div>
          <span className={`px-4 py-1 rounded-full text-xs font-semibold ${item.color}`}>
            {item.status}
          </span>
        </div>
      ))}
    </div>
  </div>
        )}
      {activeTab === 'Integration' && (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {[
      { 
        name: 'Stripe', 
        desc: 'Accept online fee payments via cards', 
        fields: ['Secret Key', 'WebHook Secret'] 
      },
      { 
        name: 'Razorpay', 
        desc: 'Indian payment gateway for fees collect', 
        fields: ['Key ID', 'Key Secret'] 
      }
    ].map((gateway) => (
      <div key={gateway.name} className="p-6 border border-gray-200 rounded-2xl bg-white shadow-sm">
        {/* Header with Toggle */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 rounded-lg">💳</div>
            <div>
              <h3 className="font-bold">{gateway.name}</h3>
              <p className="text-xs text-gray-500">{gateway.desc}</p>
            </div>
          </div>
          <button className="w-10 h-5 bg-blue-600 rounded-full relative">
            <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
          </button>
        </div>

        {/* Input Fields */}
        <div className="space-y-4">
          {gateway.fields.map((field) => (
            <div key={field}>
              <label className="text-sm font-medium text-gray-700 block mb-1">{field}</label>
              <div className="relative">
                <input 
                  type="password" 
                  placeholder=".........." 
                  className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500" 
                />
                <span className="absolute right-3 top-3.5 text-gray-400 cursor-pointer">👁️</span>
              </div>
            </div>
          ))}
          
          <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 mt-4">
            ✓ Save
          </button>
        </div>
      </div>
    ))}
  </div>
        
        )}
      </div>
    </div>
  );
};

export default Settings;
