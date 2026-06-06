import React, { useState } from 'react';
import { Search, Paperclip, Send, MoreVertical, Phone, Video, Info } from 'lucide-react';

const Messages = () => {
  const [messages] = useState([
    { id: 1, name: 'Sanju', time: '10:42 AM', lastMsg: 'That’s wonderful news! Th...', active: true },
    { id: 2, name: 'Maggi', time: '09:15 AM', lastMsg: 'Can we schedule a meeting...', unread: 2 },
    { id: 3, name: 'David ', time: 'Yesterday', lastMsg: 'I have submitted my assign...' },
  ]);
  const [input, setInput] = useState('');
const [chat, setChat] = useState([
  { id: 1, text: 'Good morning Mrs. Smith!', sender: 'user' },
  { id: 2, text: 'Good morning Mr. Fox!', sender: 'parent' },
]);
const sendMessage = () => {
  if (input.trim() === '') return;
  setChat([...chat, { id: Date.now(), text: input, sender: 'user' }]);
  setInput(''); // அனுப்பியதும் இன்புட்டை காலி செய்யவும்
};

  return (
    <div className="flex h-screen bg-gray-50 p-4 md:p-6 overflow-hidden">
      {/* Sidebar - Message List */}
      <div className="w-full md:w-1/3 bg-white rounded-3xl border border-gray-100 flex flex-col p-4 shadow-sm">
        <h2 className="text-xl font-bold mb-4">Messages</h2>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <input type="text" placeholder="Search messages..." className="w-full pl-10 pr-4 py-2.5 bg-gray-50 rounded-xl outline-none" />
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer ${msg.active ? 'bg-[#5434D6] text-white' : 'hover:bg-gray-50'}`}>
              <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
              <div className="flex-1">
                <div className="flex justify-between font-bold text-sm">{msg.name} <span className="text-[10px] opacity-70">{msg.time}</span></div>
                <div className={`text-xs ${msg.active ? 'opacity-90' : 'text-gray-500'}`}>{msg.lastMsg}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Window */}
      <div className="hidden md:flex flex-col flex-1 bg-white ml-6 rounded-3xl border border-gray-100 shadow-sm">
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
            <h3 className="font-bold">Sanjana Babu <span className="block text-[10px] text-gray-400">Parent (Alice Freeman)</span></h3>
          </div>
          <div className="flex gap-4 text-gray-500">
            <Phone size={20} /> <Video size={20} /> <Info size={20} />
          </div>
        </div>

        {/* Chat Area */}
        
<div className="flex-1 p-6 space-y-4 overflow-y-auto">
  {chat.map((m) => (
    <div 
      key={m.id} 
      className={`p-4 rounded-2xl max-w-sm text-sm shadow-sm ${
        m.sender === 'user' 
          ? 'bg-[#5434D6] text-white self-end ml-auto' // ஆசிரியர் மெசேஜ் வலது பக்கம்
          : 'bg-gray-100 text-gray-800 self-start'      // பெற்றோர் மெசேஜ் இடது பக்கம்
      }`}
    >
      {m.text}
    </div>
  ))}
</div>
        {/* Input Area */}
        <div className="p-4 border-t flex gap-2">
  <Paperclip className="text-gray-400 cursor-pointer" />
  <input 
    type="text" 
    value={input}
    onChange={(e) => setInput(e.target.value)}
    onKeyPress={(e) => e.key === 'Enter' && sendMessage()} // என்டர் கீ அழுத்தினாலும் மெசேஜ் செல்லும்
    placeholder="Type your message here..." 
    className="flex-1 outline-none" 
  />
  <button onClick={sendMessage} className="bg-[#5434D6] text-white p-2 rounded-full">
    <Send size={18} />
  </button>
    </div>
    </div>
    </div>
  );
};

export default Messages;