
import React, { useContext, useState } from 'react';
import { StudentContext } from '../context/StudentContext';
import { Camera, X } from 'lucide-react';

const StudentModal = () => {
  const { isModalOpen, setIsModalOpen } = useContext(StudentContext);
  const { addStudent } = useContext(StudentContext);
  const [image, setImage] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', dob: '', 
    grade: '', section: '', guardianName: '', relation: '', 
    guardianPhone: '', status: 'Active'
  });
  
  const [errors, setErrors] = useState({});
  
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
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };
  

  

  const handleAddStudent = (e) => {
    e.preventDefault();
    addStudent(formData);
    if (validate()) {
      console.log("Student Data:", formData);
      setIsModalOpen(false); // ஃபார்ம் சப்மிட் ஆனதும் மூடிவிடும்
    }
  };

  if (!isModalOpen) return null;

  return (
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
  <div className="flex gap-4 mt-6">
          <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 border py-2 rounded">Cancel</button>
          <button type="submit" className="flex-1 bg-blue-700 text-white py-2 rounded">Add Student</button>
        </div>
      </form>
    </div>
  );
};

export default StudentModal;