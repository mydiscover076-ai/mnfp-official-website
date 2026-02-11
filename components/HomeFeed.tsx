
import React from 'react';
import { PlayCircle, TrendingUp, ChevronRight, Zap } from 'lucide-react';

const HomeFeed: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* Featured Live Card */}
      <div className="relative aspect-[4/5] w-full bg-zinc-900 rounded-[3rem] overflow-hidden border border-white/5 group">
        <img 
          src="https://picsum.photos/seed/fashion/800/1000" 
          alt="Live Stream" 
          className="absolute inset-0 object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        
        <div className="absolute top-6 left-6 flex gap-2">
          <span className="bg-red-600 text-[10px] font-black px-4 py-1.5 rounded-full uppercase flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
            Live Now
          </span>
          <span className="glass text-[10px] font-black px-4 py-1.5 rounded-full uppercase">
            2.4k Viewing
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <PlayCircle className="w-20 h-20 text-white/50" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8 space-y-4">
          <div className="space-y-1">
            <h2 className="text-3xl font-black tracking-tight leading-tight">Summer Fashion Hub 2026</h2>
            <p className="text-sm text-zinc-400">ယနေ့ည ၈ နာရီမှာ အထူးဈေးနှုန်းများဖြင့် ရောင်းချပေးသွားပါမည်။</p>
          </div>
          <button className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all">
            Join Broadcast <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Business Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass p-6 rounded-[2rem] space-y-2">
          <TrendingUp className="text-indigo-400" size={24} />
          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Growth Rate</p>
          <p className="text-2xl font-black">+14.2%</p>
        </div>
        <div className="glass p-6 rounded-[2rem] space-y-2">
          <Zap className="text-yellow-400" size={24} />
          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Efficiency</p>
          <p className="text-2xl font-black">Optimum</p>
        </div>
      </div>

      {/* Recent Updates */}
      <div className="space-y-4">
        <div className="flex justify-between items-end px-2">
          <h3 className="text-lg font-black italic">Business Updates</h3>
          <button className="text-[10px] font-bold uppercase text-indigo-400 tracking-widest">See All</button>
        </div>
        <div className="space-y-3">
          {[1, 2].map(i => (
            <div key={i} className="glass p-4 rounded-3xl flex items-center gap-4 hover:bg-white/5 transition-colors cursor-pointer group">
              <div className="w-16 h-16 bg-zinc-800 rounded-2xl overflow-hidden flex-shrink-0">
                <img src={`https://picsum.photos/seed/biz${i}/200/200`} alt="Update" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
              </div>
              <div className="flex-1 space-y-1">
                <h4 className="text-sm font-bold truncate">Q3 Market Expansion Strategy</h4>
                <p className="text-xs text-zinc-500">2 hours ago • Strategy Board</p>
              </div>
              <ChevronRight className="text-zinc-600" size={20} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeFeed;
