
import React from 'react';
import { Cpu } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#050505] relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-900/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-900/10 rounded-full blur-[120px]"></div>

      <div className="w-full max-w-sm space-y-12 z-10">
        <div className="flex flex-col items-center space-y-6">
          <div className="w-24 h-24 bg-gradient-to-tr from-indigo-600 to-indigo-400 rounded-[2.5rem] flex items-center justify-center logo-glow rotate-12 animate-bounce-slow">
            <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
          </div>
          <div className="text-center">
            <h1 className="text-6xl font-black italic tracking-tighter">MNFP<span className="text-indigo-500">AI</span></h1>
            <p className="text-[10px] text-zinc-500 font-extrabold uppercase tracking-[0.6em] mt-3">Business Ecosystem</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="group relative">
            <input 
              type="email" 
              placeholder="အီးမေးလ် ရိုက်ထည့်ပါ" 
              className="w-full bg-zinc-900/40 border border-zinc-800 rounded-3xl py-5 px-8 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all text-sm placeholder:text-zinc-600"
            />
          </div>
          <div className="group relative">
            <input 
              type="password" 
              placeholder="လျှို့ဝှက်နံပါတ်" 
              className="w-full bg-zinc-900/40 border border-zinc-800 rounded-3xl py-5 px-8 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all text-sm placeholder:text-zinc-600"
            />
          </div>
          <button 
            onClick={onLogin}
            className="w-full bg-white text-black font-black py-5 rounded-3xl hover:bg-zinc-200 active:scale-[0.98] transition-all shadow-2xl shadow-white/5 text-lg"
          >
            ဝင်ရောက်မည်
          </button>
        </div>

        <div className="space-y-4 text-center">
          <p className="text-zinc-600 text-sm">အကောင့်မရှိသေးဘူးလား? <span className="text-indigo-400 font-bold hover:underline cursor-pointer">အသစ်ဖွင့်ရန်</span></p>
          <div className="flex items-center gap-4 justify-center py-4">
             <div className="h-[1px] w-12 bg-zinc-800"></div>
             <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Secure Access</span>
             <div className="h-[1px] w-12 bg-zinc-800"></div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) rotate(12deg); }
          50% { transform: translateY(-10px) rotate(12deg); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Login;
