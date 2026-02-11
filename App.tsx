
import React, { useState, useEffect } from 'react';
import { 
  LayoutGrid, 
  ShoppingBag, 
  MessageCircle, 
  User, 
  Bell, 
  Search, 
  Layers, 
  Plus, 
  PlayCircle,
  LogOut,
  ChevronRight,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { View, Tab, Product } from './types';
import Login from './components/Login';
import ChatInterface from './components/ChatInterface';
import ShopGrid from './components/ShopGrid';
import HomeFeed from './components/HomeFeed';
import UserProfile from './components/UserProfile';

const App: React.FC = () => {
  const [view, setView] = useState<View>('login');
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [notificationCount, setNotificationCount] = useState(3);

  const handleLogin = () => setView('main');

  if (view === 'login') {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      {/* Premium Header */}
      <header className="sticky top-0 z-50 p-4 md:p-6 flex justify-between items-center bg-black/60 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 rotate-12 transition-transform hover:rotate-0 duration-300">
            <Layers className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-black italic text-2xl tracking-tighter leading-none">MNFP</span>
            <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-[0.2em]">Official Ecosystem</span>
          </div>
        </div>
        
        <div className="flex items-center gap-5">
          <button className="p-2 text-zinc-400 hover:text-white transition-colors">
            <Search className="w-6 h-6" />
          </button>
          <button className="relative p-2 text-zinc-400 hover:text-white transition-colors">
            <Bell className="w-6 h-6" />
            {notificationCount > 0 && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-black animate-pulse"></span>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-lg mx-auto w-full p-4 mb-24 overflow-y-auto">
        <TabRenderer activeTab={activeTab} />
      </main>

      {/* Floating Glass Navigation */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[92%] max-w-sm glass rounded-[2.5rem] flex justify-around items-center p-2.5 z-50 shadow-2xl shadow-black">
        <NavButton 
          active={activeTab === 'home'} 
          onClick={() => setActiveTab('home')} 
          icon={<LayoutGrid size={24} />} 
        />
        <NavButton 
          active={activeTab === 'shop'} 
          onClick={() => setActiveTab('shop')} 
          icon={<ShoppingBag size={24} />} 
        />
        <NavButton 
          active={activeTab === 'chat'} 
          onClick={() => setActiveTab('chat')} 
          icon={<MessageCircle size={24} />} 
        />
        <NavButton 
          active={activeTab === 'user'} 
          onClick={() => setActiveTab('user')} 
          icon={<User size={24} />} 
        />
      </nav>
    </div>
  );
};

const TabRenderer: React.FC<{ activeTab: Tab }> = ({ activeTab }) => {
  switch (activeTab) {
    case 'home': return <HomeFeed />;
    case 'shop': return <ShopGrid />;
    case 'chat': return <ChatInterface />;
    case 'user': return <UserProfile />;
    default: return <HomeFeed />;
  }
};

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode }> = ({ active, onClick, icon }) => (
  <button 
    onClick={onClick}
    className={`p-4 rounded-full transition-all duration-500 flex items-center justify-center ${active ? 'nav-active scale-110' : 'text-zinc-500 hover:text-zinc-300'}`}
  >
    {icon}
  </button>
);

export default App;
