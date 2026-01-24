
import React, { useState, useRef, useEffect } from 'react';
import { getThinkingAssistantResponse } from '../geminiService';

export const ThinkingAssistant: React.FC<{ cartItems: string[] }> = ({ cartItems }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'Hello! I am your Farm Intelligence expert. Ask me about nutrition, complex recipes, or our sourcing logic.' }]);
  const [isThinking, setIsThinking] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages, isThinking]);

  const handleSend = async () => {
    if (!query.trim() || isThinking) return;
    const userMsg = query.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setQuery('');
    setIsThinking(true);
    const result = await getThinkingAssistantResponse(userMsg, cartItems);
    setMessages(prev => [...prev, { role: 'assistant', content: result }]);
    setIsThinking(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 z-40 bg-forest text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all border-4 border-white animate-float"
      >
        <svg className="w-8 h-8 text-harvest" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-cream w-full max-w-xl h-[550px] rounded-[40px] shadow-2xl flex flex-col overflow-hidden border-8 border-white animate-in zoom-in duration-300">
            <div className="bg-forest p-6 flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-harvest flex items-center justify-center"><svg className="w-6 h-6 text-forest" fill="currentColor" viewBox="0 0 24 24"><path d="M9.5 21q-.825 0-1.412-.587T7.5 19h4q0 .825-.587 1.413T9.5 21Zm-4.5-4v-2h9v2h-9Zm3.1-4q-.925-1.1-1.387-2.312T6.25 8.2q0-1.975 1.388-3.363T11 3.45q1.975 0 3.363 1.388T15.75 8.2q0 1.275-.462 2.488T13.9 13H8.1Zm-.1 2h6v-1.1q1.025-.975 1.513-2.187t.487-2.513q0-2.375-1.687-4.062T11 1.45q-2.375 0-4.062 1.688T5.25 8.2q0 1.3.488 2.513T7.25 12.9V15h.75Z"/></svg></div>
                <div>
                  <h3 className="font-black text-lg leading-none uppercase">Farm Intel</h3>
                  <span className="text-[9px] font-bold text-harvest uppercase tracking-widest">Gemini 3 Pro Reasoning</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-full"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-3xl text-sm font-medium leading-relaxed ${m.role === 'user' ? 'bg-forest text-white rounded-tr-none' : 'bg-white text-forest border rounded-tl-none'}`}>{m.content}</div>
                </div>
              ))}
              {isThinking && (
                <div className="flex justify-start">
                  <div className="bg-white p-4 rounded-3xl border border-harvest/30 flex items-center gap-2">
                    <div className="flex gap-1"><div className="w-2 h-2 bg-harvest rounded-full animate-bounce"></div><div className="w-2 h-2 bg-harvest rounded-full animate-bounce delay-150"></div></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-forest">Reasoning deeply...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="p-6 border-t bg-white flex gap-2">
              <input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} placeholder="Ask something complex..." className="flex-1 bg-cream rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-forest/20 font-medium" />
              <button onClick={handleSend} disabled={isThinking || !query.trim()} className="bg-forest text-white px-6 rounded-2xl hover:bg-leaf transition-all disabled:opacity-50">Send</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
