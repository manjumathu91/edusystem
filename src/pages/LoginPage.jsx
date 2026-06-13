import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import loginBg from '../assets/login.jpg';

const LoginPage = () => {
  const [role, setRole] = useState('Admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // ஆட்டோ ஃபில் செய்யும் பங்க்ஷன்
  const handleAutoFill = () => {
    setEmail('');
  setPassword('');
    if (role === 'Admin') {
    setEmail('myadmin@edusmart.com');
    setPassword('admin12345');
  } else if (role === 'Teacher') {
    setEmail('myteacher@edusmart.com');
    setPassword('teacher12345');
  } else {
    // Parent credentials
    setEmail('parent@edusmart.com');
    setPassword('parent12345');
  }
};
    const handleLogin = (e) => {
    e.preventDefault();
    localStorage.clear();
    localStorage.setItem('userRole', role);
    // ரோலை செக் பண்ணி சரியான பக்கத்துக்கு அனுப்புங்க
  window.location.href = '/dashboard';
  };

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center p-4"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="relative z-10 bg-[#FDFBF7] p-8 md:p-12 rounded-3xl shadow-2xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
        <p className="text-gray-500 mb-8">Sign into your careerwave account</p>

        {/* Role Toggle */}
        <div className="flex bg-gray-200 p-1 rounded-full mb-6">
          <button 
            type="button"
            onClick={() => { setRole('Admin'); setEmail(''); setPassword(''); }} 
            className={`flex-1 py-2 rounded-full font-medium transition ${role === 'Admin' ? 'bg-white shadow' : 'text-gray-500'}`}
          >Admin</button>
          <button 
            type="button"
            onClick={() => { setRole('Teacher'); setEmail(''); setPassword(''); }} 
            className={`flex-1 py-2 rounded-full font-medium transition ${role === 'Teacher' ? 'bg-white shadow' : 'text-gray-500'}`}
          >Teacher</button>
          <button 
                 type="button"
                onClick={() => { setRole('Parent'); setEmail(''); setPassword(''); }} 
                 className={`flex-1 py-2 rounded-full font-medium transition ${role === 'Parent' ? 'bg-white shadow' : 'text-gray-500'}`}
               >Parent</button>
        </div>

        <form onSubmit={handleLogin}>
          <label className="block text-sm font-semibold mb-2">Email</label>
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            name="random_user_field"
            autoComplete="off" // இங்கதான் மேஜிக் நடக்குது!
            className="w-full p-3 rounded-xl border mb-4 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-[#6D3FE0]" 
            required 
          />

          <label className="block text-sm font-semibold mb-2">Password</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            name="random_pass_field"
            autoComplete="new-password" // இங்கயும் அதே மேஜிக்!
            className="w-full p-3 rounded-xl border mb-6 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-[#6D3FE0]" 
            required 
          />
          <button 
  type="button" 
  onClick={handleAutoFill} 
  className="text-xs text-[#6D3FE0] mb-4 underline cursor-pointer"
>
  Auto-fill test credentials
</button>
          <button 
            type="submit" 
            className="w-full bg-[#6D3FE0] text-white py-3 rounded-xl font-bold hover:bg-[#5b34bc] transition"
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;