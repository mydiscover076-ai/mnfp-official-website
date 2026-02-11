
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles, Trash2 } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        id: 'welcome',
        role: 'model',
        text: "Hello! I am MNFPAI, your personal business ecosystem assistant. How can I help you optimize your ventures today? (Burmese / English support available)",
        timestamp: new Date()
      }]);
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const responseText = await geminiService.sendMessage(input, history);

    const modelMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, modelMessage]);
    setIsLoading(false);
  };

  const clearChat = () => {
    setMessages([{
      id: 'welcome',
      role: 'model',
      text: "Hello! I am MNFPAI, your personal business ecosystem assistant. How can I help you optimize your ventures today?",
      timestamp: new Date()
    }]);
  };

  return (
    <div className="flex flex-col h-[75vh] animate-in fade-in slide-in-from-bottom-6 duration-500">
      {/* Chat Header */}
      <div className="flex justify-between items-center px-2 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Sparkles size={20} className="text-white" />
          </div>
          <div className="flex flex-col">
            <h2 className="text-lg font-black italic leading-none">MNFPAI ASSISTANT</h2>
            <span className="text-[9px] text-green-500 font-bold uppercase tracking-widest flex items-center gap-1">
              <span className="w-1 h-1 bg-green-500 rounded-full"></span> Online
            </span>
          </div>
        </div>
        <button 
          onClick={clearChat}
          className="p-2 text-zinc-600 hover:text-red-400 transition-colors"
        >
          <Trash2 size={20} />
        </button>
      </div>

      {/* Messages Container */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-6 px-2 pb-6 custom-scrollbar"
      >
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in duration-300`}
          >
            <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-zinc-800' : 'bg-indigo-600/20 text-indigo-400'}`}>
                {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
              </div>
              <div className={`p-4 rounded-3xl text-sm leading-relaxed ${
                msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'glass text-zinc-200 rounded-tl-none border border-white/5'
              }`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-in fade-in duration-300">
            <div className="flex gap-3 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
                <Bot size={14} />
              </div>
              <div className="p-4 glass rounded-3xl rounded-tl-none border border-white/5">
                <Loader2 className="w-5 h-5 animate-spin text-zinc-500" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Section */}
      <div className="mt-4 p-2 bg-zinc-900/50 rounded-[2.5rem] border border-white/5 flex items-center gap-2">
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask anything..."
          className="flex-1 bg-transparent border-none py-4 px-6 focus:outline-none text-sm placeholder:text-zinc-600"
        />
        <button 
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className={`p-4 rounded-full transition-all ${
            input.trim() && !isLoading 
            ? 'bg-white text-black shadow-xl shadow-white/10 active:scale-90' 
            : 'bg-zinc-800 text-zinc-600'
          }`}
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default ChatInterface;
