
import React, { useState, useRef, useEffect } from 'react';
import { getSimulationResponse } from '../services/geminiService';
import { PATIENT_PROFILES } from '../constants';
import { PatientProfile, ChatMessage } from '../types';
// Fix: Added missing Loader2 import from lucide-react
import { Send, User, Bot, RefreshCw, MessageSquare, Loader2 } from 'lucide-react';

const Simulation: React.FC = () => {
  const [selectedPatient, setSelectedPatient] = useState<PatientProfile | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, isTyping]);

  const startSimulation = (patient: PatientProfile) => {
    setSelectedPatient(patient);
    setChatHistory([
      { role: 'model', content: `你好，我是${patient.name}。聽說你是來了解我的狀況的...` }
    ]);
  };

  const handleSend = async () => {
    if (!userInput.trim() || !selectedPatient || isTyping) return;

    const userMsg: ChatMessage = { role: 'user', content: userInput };
    setChatHistory(prev => [...prev, userMsg]);
    setUserInput('');
    setIsTyping(true);

    try {
      const response = await getSimulationResponse([...chatHistory, userMsg], selectedPatient.scenario);
      setChatHistory(prev => [...prev, { role: 'model', content: response }]);
    } catch (e) {
      setChatHistory(prev => [...prev, { role: 'model', content: '對不起，我現在有點不舒服，無法回答。' }]);
    } finally {
      setIsTyping(false);
    }
  };

  if (!selectedPatient) {
    return (
      <div className="space-y-8">
        <header>
          <h2 className="text-2xl font-bold">多樣化個案模擬</h2>
          <p className="text-slate-500">練習與不同背景的病人進行靈性對話</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PATIENT_PROFILES.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all">
              <div className="h-24 bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/20 border-4 border-white/30 flex items-center justify-center">
                  <User size={32} className="text-white" />
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-slate-900">{p.name}</h3>
                  <span className="text-[10px] px-2 py-1 rounded-full bg-indigo-50 text-indigo-600 font-bold uppercase">
                    {p.spirituality}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-4 h-12 line-clamp-2">{p.background}</p>
                <button
                  onClick={() => startSimulation(p)}
                  className="w-full bg-indigo-600 text-white font-bold py-2 rounded-xl hover:bg-indigo-700 transition-colors"
                >
                  開始模擬
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b bg-slate-50 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelectedPatient(null)} className="text-slate-400 hover:text-indigo-600">
            <RefreshCw size={20} />
          </button>
          <div>
            <h3 className="font-bold text-slate-900">模擬：{selectedPatient.name}</h3>
            <p className="text-[10px] text-slate-500">{selectedPatient.scenario}</p>
          </div>
        </div>
        <div className="hidden md:flex gap-2">
          {['F', 'I', 'C', 'A'].map(letter => (
            <span key={letter} className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-black">
              {letter}
            </span>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
        {chatHistory.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-indigo-600' : 'bg-white border border-slate-200'
              }`}>
                {msg.role === 'user' ? <User size={16} className="text-white" /> : <Bot size={16} className="text-indigo-600" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700'
              }`}>
                {msg.content}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-2">
              <Loader2 className="animate-spin text-indigo-600" size={16} />
              <span className="text-xs text-slate-400">病人正在思考回答...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t">
        <div className="flex gap-2">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="輸入您想問病人的問題 (例如：這些信仰對您的生活有何影響？)"
            className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <button
            onClick={handleSend}
            disabled={isTyping}
            className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Simulation;
