import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import { Search, ChevronDown, Upload, Edit2,Camera, X } from 'lucide-react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { useMemo } from 'react';
const UserManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All Grades');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [showGradeDrop, setShowGradeDrop] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [showStatusDrop, setShowStatusDrop] = useState(false);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [isStaffParentModalOpen, setIsStaffParentModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Students');
  const [modalTitle, setModalTitle] = useState('Add New Student');
  const [students,setStudents] = useState([
    { id: 'STU-24001', name: 'Aliya',type: 'Students', email: 'aliaya.j@example.com', grade: 'Grade 5',section: 'A', guardian: 'Ramasamy',relation: 'Father', status: 'Active', date: '15/24/2023' },
    { id: 'STU-24002', name: 'Sarawathi',type: 'Students', email: 'saras.w@example.com', grade: 'Grade 7',section: 'B', guardian: 'Renuka',relation: 'Mother', status: 'Inactive', date: 'Oct 22, 2023' },
    { id: 'STU-24003', name: 'Amudhan ',type: 'Students', email: 'amudhu.j@example.com', grade: 'Grade 8',section: 'A', guardian: 'Michael Johnson',relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
    { id: 'STU-24004', name: 'Sarth',type: 'Students', email: 'sa.w@example.com', grade: 'Grade 6',section: 'B', guardian: 'Emma', relation: 'Mother',status: 'Inactive', date: 'Oct 22, 2023' },
    { id: 'STU-24005', name: 'Rohini',type: 'Students', email: 'rohini.j@example.com', grade: 'Grade 9',section: 'A', guardian: 'Johnson',relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
    { id: 'STU-24006', name: 'Santhosh',type: 'Students', email: 'sarahosh.w@example.com', grade: 'Grade 6',section: 'B', guardian: 'Williams', relation: 'Mother',status: 'Inactive', date: 'Oct 22, 2023' },
    { id: 'STU-24007', name: 'Arul',type: 'Students', email: 'arul.j@example.com', grade: 'Grade 8',section: 'A', guardian: 'Mich Johns',relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
    { id: 'STU-24008', name: 'Swan',type: 'Students', email: 'swan.w@example.com', grade: 'Grade 6',section: 'B', guardian: 'Mahalakshmi',relation: 'Mother', status: 'Inactive', date: 'Oct 22, 2023' },
    { id: 'STU-24009', name: 'Ramo',type: 'Students', email: 'ramo.j@example.com', grade: 'Grade 5',section: 'A', guardian: 'Michael ',relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
    { id: 'STU-24010', name: 'Nithya',type: 'Students', email: 'niya.w@example.com', grade: 'Grade 6',section: 'B', guardian: 'Soniya', relation: 'Mother',status: 'Inactive', date: 'Oct 22, 2023' },
    { id: 'STU-24011', name: 'Ayura',type: 'Students', email: 'ayura.j@example.com', grade: 'Grade 5',section: 'A', guardian: 'Rajasekar',relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
    { id: 'STU-24012', name: 'selvam',type: 'Students', email: 'selvam.w@example.com', grade: 'Grade 6',section: 'B', guardian: 'Emmam', relation: 'Mother', status: 'Inactive', date: 'Oct 22, 2023' },
    { id: 'STU-24013', name: 'Allis',type: 'Students', email: 'alex.j@example.com', grade: 'Grade 6',section: 'A', guardian: 'Babu',relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
    { id: 'STU-24014', name: 'Somya',type: 'Students', email: 'sowh.w@example.com', grade: 'Grade 6',section: 'B', guardian: 'Mani',  relation: 'Mother',status: 'Inactive', date: 'Oct 22, 2023' },
    { id: 'STU-24015', name: 'latha',type: 'Students', email: 'latha.j@example.com', grade: 'Grade 5',section: 'A', guardian: 'Chelldurai',relation: 'Father', status: 'Active', date: 'Oct 24, 2023' },
 ]);
    const [users, setUsers] = useState([
    { id: 'STF-101', name: 'Ravi', type: 'Staff', email: 'ravi@school.com', phone: '9876543210', dept: 'Math' },
    { id: 'STF-102', name: 'Rajesh', type: 'Staff', email: 'ravi@school.com', phone: '9876543210', dept: 'Math' },
    { id: 'STF-103', name: 'Priya', type: 'Staff', email: 'ravi@school.com', phone: '9876543210', dept: 'Math' },
    { id: 'PAR-001', name: 'Devi', type: 'Parents', email: 'devi@gmail.com', phone: '9988734655' },
    { id: 'PAR-002', name: 'Niranjan', type: 'Parents', email: 'devi@gmail.com', phone: '9688776634' },
    { id: 'PAR-003', name: 'Veerasamy', type: 'Parents', email: 'devi@gmail.com', phone: '9888776655' }
  ]);
  const handleEditClick = (student) => {
  setEditingStudent(student); 
  setFormData(student);       
  setIsModalOpen(true);     
};
  // Excel Import Function
    const handleFileUpload = (e) => {
  const file = e.target.files[0];
  console.log("Uploaded file:", file);
  if (!file) return;
  const reader = new FileReader();

  reader.onload = (event) => {
    const data = new Uint8Array(event.target.result);
    const workbook = XLSX.read(data, { type: 'array' });
    const jsonData = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);

   // Duplicate check pannura logic inga thaan
    setStudents((prev) => {
      const newEntries = jsonData.filter((newItem) => 
      
        !prev.some((existingItem) => existingItem.id === newItem.id)
      );
      
      const duplicates = jsonData.length - newEntries.length;

      // மெசேஜ் காட்டுகிறோம்
      if (newEntries.length > 0) {
        alert(`New Students ${newEntries.length}succesful added!`);
      }
      
      if (duplicates > 0) {
        alert(`${duplicates} Student detail already exsists.`);
      }

      return [...prev, ...newEntries];
    });
  };
  reader.readAsArrayBuffer(file);
};
  // 1. SEARCH & FILTER FUNCTIONALITY
const filteredStudents = students.filter((s) => {
  const name = s.name || '';
  const id = s.id || '';
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.id.toLowerCase().includes(searchTerm.toLowerCase());
    const fullGrade = `${s.grade} - ${s.section}`;
    const matchesGrade = gradeFilter === 'All Grades' || s.grade === gradeFilter;
    const matchesStatus = statusFilter === 'All Status' || s.status === statusFilter;
    const matchesTab = s.type === activeTab;
    return matchesSearch && matchesGrade && matchesStatus && matchesTab;
  });
  // 2. DELETE FUNCTIONALITY
  const handleDeleteStudent = (id) => {
  // உறுதிப்படுத்துதல் (Confirmation)
  if (window.confirm("Are want to Delete Student Details?")) {
    setStudents(students.filter((student) => student.id !== id));
  }
};

  // Form State
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', dob: '', grade: '', section: '', guardian: ''
  });
  const [errors, setErrors] = useState({});
  const [image, setImage] = useState(null);

  // 1. FORM VALIDATION & SUBMIT
  const validate = () => {
    let tempErrors = {};
    if (!formData.firstName) tempErrors.firstName = "First Name is required";
    if (!formData.lastName) tempErrors.lastName = "Last Name is required";
    if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "Valid Email is required";
    if (!/^\d{10}$/.test(formData.phone)) tempErrors.phone = "10-digit Phone number required";
    if (!formData.dob) tempErrors.dob = "Date of Birth is required";
    if (!formData.grade) tempErrors.grade = "Grade is required";
    if (!formData.section) tempErrors.section = "Section is required";
    if (!formData.relation) tempErrors.relation = "Please select relation";
    if (!formData.guardianName) tempErrors.guardianName = "Parent name required";
     if (!formData.guardianPhone || !/^\d{10}$/.test(formData.guardianPhone)) {
    tempErrors.guardianPhone = "Valid 10-digit number required";
  }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    // 1. முதல்ல டூப்ளிகேட் செக் பண்ணுங்க
  
    if (validate()) {
      const newStudent = {
        id: `STU-${Math.floor(10000 + Math.random() * 90000)}`,
        name: `${formData.firstName} ${formData.lastName}`,
        type:'Students',
        email: formData.email,
        grade: formData.grade,
        section: formData.section,
        guardian: formData.guardianName,
        relation: formData.relation,
        status: 'Active',
        date: new Date().toLocaleDateString()
      };
      const isDuplicate = students.some(student => 
    (formData.id && student.id === formData.id) || 
    (formData.email && student.email === formData.email)
  );

  if (isDuplicate) {
    alert("Student Id and Email Already exsists!");
    return;
  }
      setStudents([...students, { 
    ...formData, 
    id: formData.id || `STU-${Math.floor(Math.random() * 90000)}` 
  }]);
  setStudents([...students, newStudent]);
      setIsModalOpen(false);
      setFormData({ firstName: '', lastName: '', email: '', phone: '', dob: '', grade: '', section: '', guardian: '' });
    }
  };
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };
  const handleUpdateStudent = () => {
  
  setStudents(students.map((student) => 
    student.id === formData.id ? formData : student
  ));

  setIsEditModalOpen(false);
  
  // formData-வை காலி செய்கிறோம்
  setFormData({ name: '', email: '', grade: '', status: 'Active',guardianPhone: '' });
};
const filteredData = students.filter(u => u.type === activeTab);

  const handleSave = (e) => {
  e.preventDefault();

  if (activeTab === 'Students') {
    // Student-க்கு மட்டும் தனியா வச்சிருக்க பங்க்ஷனை கூப்பிடுறோம்
    handleAddStudent(e);
  } else {
    // Staff மற்றும் Parent-க்கு
    if (isEditModalOpen) {
      // எடிட் மோட் - பழைய டேட்டாவை அப்டேட் பண்ணுது
      setUsers(users.map(u => u.id === formData.id ? formData : u));
      setIsEditModalOpen(false);
    } else {
      // புதியதாக ஆட் பண்ணுது
      const prefix = activeTab === 'Staff' ? 'STF' : (activeTab === 'Parents' ? 'PAR' : 'STU');
      const fullName = `${formData.firstName || ''} ${formData.lastName || ''}`.trim();
      const newUser = { 
        ...formData, 
        id: `${prefix}-${Math.floor(Math.random() * 1000)}`, 
        type: activeTab,
        name: fullName,// இங்கேயும் பெயரை சேர்த்துக்கோங்க
      };
      setUsers([...users, newUser]);
      setIsModalOpen(false);
    }
    setFormData({}); // ஃபார்மை காலி பண்ணுது
  }
};
  
return (
    <div className="p-8 bg-gray-50 min-h-screen mb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-gray-500">Manage Students, Staffs and parents across the school</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
  <input type="file" id="excelInput" className="hidden" onChange={handleFileUpload} accept=".xlsx, .xls" />
  <label htmlFor="excelInput" className="flex items-center gap-2 border px-4 py-2 rounded-lg bg-white cursor-pointer">
    <Upload size={18}/> Import Excel
  </label>
</div>
{activeTab === 'Students' ? (
    <button 
      onClick={() => { setModalTitle('Add New Student'); setIsModalOpen(true); }} 
      className="flex items-center gap-2 bg-blue-700 text-white px-4 py-2 rounded-lg"
    >
      <Plus size={18}/> Add Student
    </button>
  ) : (
    <button 
    onClick={() => { setModalTitle(`Add New ${activeTab.slice(0, -1)}`); setIsModalOpen(true); }} 
    className="bg-green-600 text-white px-4 py-2 rounded-lg"
  >
    Add {activeTab.slice(0, -1)}
  </button>
  )}
        </div>
      </div>

      {/* Summary Badges (Students 25, Staff 10, Parents 05) */}
      <div className="flex gap-3 mb-6">
        {['Students', 'Staff', 'Parents'].map((tab) => (
    <button
      key={tab}
      onClick={() => setActiveTab(tab)}
      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
        activeTab === tab ? 'bg-blue-700 text-white' : 'bg-gray-200 text-gray-700'
      }`}
    >
      {tab}
    </button>
  ))}
      </div>

     {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input 
          className="flex-1 p-2 border rounded" 
          placeholder="Search..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
        />
        
        {/* Grade Filter */}
        <div className="relative">
          <button onClick={() => setShowGradeDrop(!showGradeDrop)} className="border px-4 py-2 bg-white rounded">{gradeFilter} ▾</button>
          {showGradeDrop && (
            <div className="absolute bg-white border mt-1 w-32 shadow-lg">
              {['All Grades', 'Grade 5', 'Grade 6'].map(g => (
                <div className="p-2 cursor-pointer hover:bg-gray-100" onClick={() => {setGradeFilter(g); setShowGradeDrop(false)}}>{g}</div>
              ))}
            </div>
          )}
        </div>

        {/* Status Filter */}
        <div className="relative">
          <button onClick={() => setShowStatusDrop(!showStatusDrop)} className="border px-4 py-2 bg-white rounded">{statusFilter} ▾</button>
          {showStatusDrop && (
            <div className="absolute bg-white border mt-1 w-32 shadow-lg">
              {['All Status', 'Active', 'Inactive'].map(s => (
                <div className="p-2 cursor-pointer hover:bg-gray-100" onClick={() => {setStatusFilter(s); setShowStatusDrop(false)}}>{s}</div>
              ))}
            </div>
          )}
        </div>
      </div>
{activeTab === 'Students' && (
  <div className="bg-white rounded-xl shadow border overflow-x-auto">
    <table className="w-full text-left">
      <thead className="bg-gray-100 border-b">
        <tr>
          <th className="p-4">STUDENT DETAILS</th>
          <th className="p-4">STUDENT ID</th>
          <th className="p-4">GRADE/CLASS</th>
          <th className="p-4">GUARDIAN</th>
          <th className="p-4">STATUS</th>
          <th className="p-4">JOINED DATE</th>
          <th className="p-4">ACTIONS</th>
        </tr>
      </thead>
      <tbody>
        {filteredStudents.map((s) => (
          <tr key={s.id} className="border-b">
            <td className="p-4 font-medium">{s.name}<br/><span className="text-xs text-gray-400">{s.email}</span></td>
            <td className="p-4">{s.id}</td>
            <td className="p-4">{s.grade} - {s.section}</td>
            <td className="p-4">{s.guardian}<br/><span className="text-xs text-gray-400">{s.relation}</span></td> {/* இங்க text-gray-400 என மாற்றவும் */}
            <td className="p-4">
              <span className={`px-2 py-1 rounded-full text-xs ${s.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                ● {s.status}
              </span>
            </td>
            <td className="p-4">{s.date}</td>
            <td className="p-4 flex gap-3">
              <Edit2 size={18} className="cursor-pointer" onClick={() => { setFormData(s); setIsEditModalOpen(true); }} />
              <Trash2 size={18} className="text-red-500 cursor-pointer" onClick={() => handleDeleteStudent(s.id)} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}
  {/* Staff & Parents-க்கு புதிய டேபிள் */}
{(activeTab === 'Staff' || activeTab === 'Parents') && (
  <div className="bg-white rounded-xl shadow border overflow-x-auto p-4">
    <div className="flex justify-between mb-4">
      <h2 className="text-xl font-bold">{modalTitle} List</h2>
      
    </div>
    <table className="w-full text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-4">NAME</th>
          <th className="p-4">EMAIL</th>
          <th className="p-4">PHONE</th>
          <th className="p-4">ACTIONS</th>
        </tr>
      </thead>
      <tbody>
        {users.filter(u => u.type === activeTab).map((user) => (
          <tr key={user.id} className="border-b">
            <td className="p-4">{user.name}</td>
            <td className="p-4">{user.email}</td>
            <td className="p-4">{user.phone}</td>
            <td className="p-4 flex gap-3">
              <button 
    onClick={() => { 
      setFormData(user); // 
      setIsEditModalOpen(true); // 
      setModalTitle('Edit ' + activeTab.slice(0, -1)); //
    }}
    className="text-blue-600 hover:text-blue-800"
  >
    <Edit size={16} />
  </button>

  {/* Delete Button */}
  <button 
    onClick={() => {
      
      if (window.confirm("Are You want to delete?")) {
        setUsers(users.filter((item) => item.id !== user.id));// 
      }
    }}
    className="text-red-500 hover:text-red-700"
  >
    <Trash2 size={18} />
  </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}
      {/* Modal */}
      {activeTab === 'Students' && isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
          <form onSubmit={handleAddStudent} className="bg-white p-6 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between mb-4">
              <h2 className="text-xl font-bold">Add New Student</h2>
              <X onClick={() => setIsModalOpen(false)} className="cursor-pointer" />
            </div>
            
            {/* Photo Upload Section */}
            <div className="flex flex-col items-center mb-4">
              <label className="cursor-pointer">
                {image ? (
                  <img src={image} alt="Preview" className="w-20 h-20 rounded-full object-cover border" />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center border">
                    <Camera size={30} className="text-gray-500" />
                  </div>
                )}
                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
              </label>
              <p className="text-sm mt-2">Upload Photo</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
             {/* First Name */}
                 <div className="flex flex-col">
                  <input 
                         className={`border p-2 rounded ${errors.firstName ? 'border-red-500' : 'border-gray-300'}`} 
                        placeholder="First Name" 
                        onChange={(e) => setFormData({...formData, firstName: e.target.value})} 
                               />
                           {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                        </div>

                 {/* Last Name */}
                 <div className="flex flex-col">
                     <input 
                       className={`border p-2 rounded ${errors.lastName ? 'border-red-500' : 'border-gray-300'}`} 
                       placeholder="Last Name" 
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})} 
                         />
                          {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                   </div>
                   {/* Email */}
                      <div className="col-span-2 flex flex-col">
                      <input 
                        className={`border p-2 rounded ${errors.email ? 'border-red-500' : 'border-gray-300'}`} 
                        placeholder="Email" 
                        onChange={(e) => setFormData({...formData, email: e.target.value})} 
                          />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                      </div>

                    {/* Phone */}
                    <div className="flex flex-col">
                          <input 
                               type="tel"
                                   className={`border p-2 rounded ${errors.phone ? 'border-red-500' : 'border-gray-300'}`} 
                                  placeholder="Phone (10 digits)" 
                                 onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                         />
                       {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>

                  {/* Date of Birth */}
                  <div className="flex flex-col">
                         <input 
                           type="date"
                            className={`border p-2 rounded ${errors.dob ? 'border-red-500' : 'border-gray-300'}`} 
                               onChange={(e) => setFormData({...formData, dob: e.target.value})} 
                           />
                             {errors.dob && <p className="text-red-500 text-xs mt-1">{errors.dob}</p>}
                          </div>

                   {/* Grade */}
                   <div className="flex flex-col">
                    <input 
                       className={`border p-2 rounded ${errors.grade ? 'border-red-500' : 'border-gray-300'}`} 
                     placeholder="Grade" 
                    onChange={(e) => setFormData({...formData, grade: e.target.value})} 
                    />
                    {errors.grade && <p className="text-red-500 text-xs mt-1">{errors.grade}</p>}
                    </div>

                   {/* Section */}
                    <div className="flex flex-col">
                      <input 
                       className={`border p-2 rounded ${errors.section ? 'border-red-500' : 'border-gray-300'}`} 
                       placeholder="Section" 
                       onChange={(e) => setFormData({...formData, section: e.target.value})} 
                         />
                       {errors.section && <p className="text-red-500 text-xs mt-1">{errors.section}</p>}
                       </div>
                    {/* Parent Information Section */}
<div className="mt-4">
  <h3 className="font-bold mb-2">Parent Information</h3>
  <div className="grid grid-cols-2 gap-4">
    <div className="flex flex-col">
      <input 
        className={`border p-2 rounded ${errors.guardianName ? 'border-red-500' : ''}`} 
        placeholder="Parent Name" 
        value={formData.guardianName}
        onChange={(e) => setFormData({...formData, guardianName: e.target.value})}
      />
      {errors.guardianName && <p className="text-red-500 text-xs">{errors.guardianName}</p>}
    </div>
    <div className="flex flex-col">
      <select 
        className="border p-2 rounded"
        onChange={(e) => setFormData({...formData, relation: e.target.value})}
      >
        <option value="">Select Relation</option>
        <option value="Father">Father</option>
        <option value="Mother">Mother</option>
        <option value="Guardian">Guardian</option>
      </select>
    </div>
    <div className="flex flex-col">
      <input 
        className={`border p-2 rounded ${errors.guardianPhone ? 'border-red-500' : ''}`} 
        placeholder="Phone Number" 
        value={formData.guardianPhone}
        onChange={(e) => setFormData({...formData, guardianPhone: e.target.value})}
      />
      {errors.guardianPhone && <p className="text-red-500 text-xs">{errors.guardianPhone}</p>}
    </div>
  </div>
</div>

{/* Status Section */}
<div className="mt-4">
  <label className="block text-sm font-medium mb-1">Status</label>
  <select 
    className="border p-2 rounded w-full"
    value={formData.status}
    onChange={(e) => setFormData({...formData, status: e.target.value})}
  >
    <option value="Active">Active</option>
    <option value="Inactive">Inactive</option>
  </select>
</div>
                 </div>

               {/* Buttons */}
               <div className="flex gap-4 mt-6">
                       <button 
                           type="button" 
                           onClick={() => setIsModalOpen(false)} 
                          className="flex-1 border py-2 rounded text-gray-600 hover:bg-gray-100"
                             >
                                  Cancel
                               </button>
                 <button type="submit" className="flex-1 bg-blue-700 text-white py-2 rounded">Add Student</button>
                  </div>
          </form>
        </div>
        )}
              {isEditModalOpen && (
  <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
    <div className="bg-white p-6 rounded-2xl w-full max-w-lg shadow-xl">
      <h2 className="text-xl font-bold mb-4">Edit Student Details</h2>
      
      <div className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Student Name</label>
          <input 
            className="w-full border p-2 rounded-lg" 
            value={formData.name || ''} 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
          />
        </div>
        {/* Grade and Class (Grid Layout) */}
<div className="grid grid-cols-2 gap-4">
  <div>
    <label className="block text-sm font-medium mb-1">Grade</label>
    <input 
      className="w-full border p-2 rounded-lg" 
      placeholder="e.g., Grade 5"
      value={formData.grade || ''} 
      onChange={(e) => setFormData({...formData, grade: e.target.value})} 
    />
  </div>
  <div>
    <label className="block text-sm font-medium mb-1">Class/Section</label>
    <input 
      className="w-full border p-2 rounded-lg" 
      placeholder="e.g., A"
      value={formData.section || ''} 
      onChange={(e) => setFormData({...formData, section: e.target.value})} 
    />
  </div>
</div>

        {/* Email & Phone (Grid) */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input 
              className="w-full border p-2 rounded-lg" 
              value={formData.email || ''} 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input 
              className="w-full border p-2 rounded-lg" 
              value={formData.guardianPhone || ''} 
              onChange={(e) => setFormData({...formData, guardianPhone: e.target.value})} 
            />
          </div>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select 
            className="w-full border p-2 rounded-lg"
            value={formData.status || 'Active'}
            onChange={(e) => setFormData({...formData, status: e.target.value})}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-6">
        <button 
          onClick={() => setIsEditModalOpen(false)} 
          className="px-4 py-2 border rounded-lg"
        >
          Cancel
        </button>
        <button 
          onClick={handleUpdateStudent} 
          className="px-4 py-2 bg-blue-700 text-white rounded-lg"
        >
          Update Student
        </button>
      </div>
    </div>
  </div>
)}
{/* Staff & Parent Modal */}
{isModalOpen && activeTab !== 'Students' && (
  <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
    <form onSubmit={handleSave} className="bg-white p-6 rounded-2xl w-full max-w-sm">
      <h2 className="text-xl font-bold mb-4">Add {activeTab.slice(0, -1)}</h2>
      
      <div className="space-y-4">
        <input 
  type="text" 
  placeholder="First Name" 
  className="w-full border p-2 rounded"
  onChange={(e) => setFormData({...formData, firstName: e.target.value})} 
/>
<input 
  type="text" 
  placeholder="Last Name" 
  className="w-full border p-2 rounded"
  onChange={(e) => setFormData({...formData, lastName: e.target.value})} 
/>
        <input 
          placeholder="Email" 
          className="w-full border p-2 rounded"
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
        <input 
          placeholder="Phone" 
          className="w-full border p-2 rounded"
          onChange={(e) => setFormData({...formData, phone: e.target.value})}
        />
        
        {/* Staff-க்கு மட்டும் Dept வேணும்னா இத யூஸ் பண்ணிக்கலாம் */}
        {activeTab === 'Staff' && (
          <input 
            placeholder="Department" 
            className="w-full border p-2 rounded"
            onChange={(e) => setFormData({...formData, dept: e.target.value})}
          />
        )}
      </div>

      <div className="flex gap-4 mt-6">
        <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 border py-2 rounded">Cancel</button>
        <button type="submit" className="flex-1 bg-green-600 text-white py-2 rounded">Add {activeTab.slice(0, -1)}</button>
      </div>
    </form>
  </div>
)}
    </div>
  );
};
export default UserManagement;