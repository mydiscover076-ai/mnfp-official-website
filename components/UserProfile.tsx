
import React from 'react';
import { 
  Settings, 
  CreditCard, 
  ShieldCheck, 
  HelpCircle, 
  LogOut, 
  ChevronRight,
  Gem,
  CheckCircle2
} from 'lucide-react';

const UserProfile: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-500">
      {/* Profile Header */}
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <div className="w-28 h-28 rounded-[2.5rem] overflow-hidden border-4 border-indigo-600 p-1.5 rotate-6 hover:rotate-0 transition-transform duration-500">
            <img src="https://picsum.photos/seed/user/400/400" alt="Avatar" className="w-full h-full object-cover rounded-[2rem]" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-green-500 p-1.5 rounded-full border-4 border-black">
            <CheckCircle2 size={16} className="text-white" />
          </div>
        </div>
        
        <div className="space-y-1">
          <h2 className="text-2xl font-black uppercase tracking-tight">Ko Min Nay</h2>
          <div className="flex items-center gap-2 justify-center">
            <span className="bg-indigo-600/20 text-indigo-400 text-[10px] font-black px-3 py-1 rounded-full uppercase flex items-center gap-1.5">
              <Gem size={10} /> Diamond Member
            </span>
          </div>
        </div>
      </div>

      {/* Action Grid */}
      <div className="grid grid-cols-1 gap-3">
        <MenuButton icon={<CreditCard size={20} />} label="Billing & Payments" sub="Manage subscriptions & history" />
        <MenuButton icon={<ShieldCheck size={20} />} label="Security" sub="2FA and password management" />
        <MenuButton icon={<Settings size={20} />} label="App Settings" sub="Language, notifications, display" />
        <MenuButton icon={<HelpCircle size={20} />} label="Help Center" sub="Support and documentation" />
      </div>

      <button className="w-full glass hover:bg-red-500/10 border-red-500/20 text-red-500 font-bold py-5 rounded-[2rem] flex items-center justify-center gap-2 transition-all">
        <LogOut size={20} /> Sign Out
      </button>

      <div className="text-center">
        <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">MNFP Ecosystem Version 2.4.0-Beta</p>
      </div>
    </div>
  );
};

const MenuButton: React.FC<{ icon: React.ReactNode, label: string, sub: string }> = ({ icon, label, sub }) => (
  <button className="glass p-5 rounded-[2rem] flex items-center justify-between group hover:bg-white/5 transition-all">
    <div className="flex items-center gap-4">
      <div className="p-3 bg-zinc-800 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
        {icon}
      </div>
      <div className="text-left">
        <p className="text-sm font-bold uppercase tracking-tight">{label}</p>
        <p className="text-[10px] text-zinc-500 font-bold">{sub}</p>
      </div>
    </div>
    <ChevronRight size={18} className="text-zinc-600 group-hover:text-white transition-colors" />
  </button>
);

export default UserProfile;
