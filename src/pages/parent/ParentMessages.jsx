import React, { useState } from 'react';
import { Send, Search, UserCircle, Check } from 'lucide-react';

const Messages = () => {
  const [chatData, setChatData] = useState([
    { id: 1, name: 'Ms. Sanjana(Class Teacher)', lastMsg: 'Parent-teacher meeting on Monday.', unread: 2, time: '10:30 AM' },
    { id: 2, name: 'School Admin', lastMsg: 'Fees receipt uploaded successfully.', unread: 0, time: 'Yesterday' },
  ]);

  const [activeChat, setActiveChat] = useState(chatData[0]);
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello, regarding the upcoming exam.', sender: 'other', time: '10:00 AM' },
    { id: 2, text: 'Sure, tell me.', sender: 'me', time: '10:05 AM' },
    { id: 3, text: 'Parent-teacher meeting on Monday.', sender: 'other', time: '10:30 AM' }
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (inputText.trim() === '') return;
    const newMsg = { id: Date.now(), text: inputText, sender: 'me', time: 'Just now' };
    setMessages([...messages, newMsg]);
    setInputText('');
  };

  return (
    <div className="flex h-[80vh] bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      {/* இடது பக்கம்: மெசேஜ் லிஸ்ட் */}
      <div className="w-1/3 border-r border-gray-100 p-6">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-xl outline-none" />
        </div>
        {chatData.map(chat => (
          <div key={chat.id} onClick={() => setActiveChat(chat)} className={`p-4 rounded-2xl cursor-pointer ${activeChat.id === chat.id ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
            <p className="font-bold">{chat.name}</p>
            <p className="text-sm text-gray-500 truncate">{chat.lastMsg}</p>
          </div>
        ))}
      </div>

      {/* வலது பக்கம்: சாட் விண்டோ */}
      <div className="w-2/3 flex flex-col">
        <div className="p-6 border-b flex items-center gap-3">
          <UserCircle size={40} className="text-blue-600" />
          <h2 className="text-xl font-bold">{activeChat.name}</h2>
        </div>
        
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`px-4 py-2 rounded-2xl max-w-xs ${msg.sender === 'me' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t flex gap-2">
          <input 
            value={inputText} onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' ? handleSend() : null}
            className="flex-1 p-3 bg-gray-50 rounded-xl outline-none" placeholder="Type a message..." 
          />
          <button onClick={handleSend} className="bg-blue-600 text-white p-3 rounded-xl"><Send size={20} /></button>
        </div>
      </div>
    </div>
  );
};

export default Messages;