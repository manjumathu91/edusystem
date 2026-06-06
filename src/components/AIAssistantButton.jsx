import React, { useState } from 'react';
import { Sparkles, X, Send } from 'lucide-react';

const AIAssistantButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* மெயின் பட்டன் */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-50 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl shadow-xl flex items-center gap-2 transition-all"
      >
        <Sparkles size={20} />
        <span className="font-bold">{isOpen ? "Close" : "AI Assistant"}</span>
      </button>

      {/* சாட் விண்டோ (Chat UI) */}
      {isOpen && (
        <div className="fixed bottom-24 right-8 w-80 h-96 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 flex flex-col z-50">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">EduSmart AI</h3>
            <X size={18} className="cursor-pointer" onClick={() => setIsOpen(false)} />
          </div>
          
          <div className="flex-1 overflow-y-auto mb-4 bg-gray-50 rounded-xl p-3 text-sm">
            Hi! How can I help you with your class today?
          </div>

          <div className="flex gap-2">
            <input className="flex-1 p-2 border rounded-lg text-sm" placeholder="Ask anything..." />
            <button className="bg-indigo-600 text-white p-2 rounded-lg"><Send size={16} /></button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistantButton;