import { Home, ShoppingCart, Repeat, User } from 'lucide-react';

export default function Layout({ children, activeTab = 'home', onNavigate }) {
  return (
    <div className="bg-rushb-black min-h-screen text-white font-sans max-w-md mx-auto relative overflow-hidden shadow-2xl overflow-y-scroll pb-20">
      {/* Mobile Status Bar Simulation */}
      <div className="sticky top-0 z-50 bg-rushb-black/80 backdrop-blur-md px-6 py-3 flex justify-between items-center text-xs text-gray-400">
        <span>9:41</span>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-full bg-rushb-gold/20 border border-rushb-gold/50"></div>
          <div className="w-3 h-3 rounded-full bg-rushb-gold/20 border border-rushb-gold/50"></div>
          <div className="w-3 h-3 rounded-full bg-rushb-gold/50"></div>
        </div>
      </div>

      {children}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-t border-white/10 pb-6 pt-3 px-6 flex justify-between items-center max-w-md mx-auto text-[10px] font-medium tracking-wide">
        <button
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-rushb-gold' : 'text-gray-500 hover:text-white'} transition-colors`}
        >
          <Home className="w-6 h-6" />
          <span>市场</span>
        </button>
        <button
          onClick={() => onNavigate('buy')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'buy' ? 'text-rushb-gold' : 'text-gray-500 hover:text-white'} transition-colors`}
        >
          <ShoppingCart className="w-6 h-6" />
          <span>求购</span>
        </button>
        <button
          onClick={() => onNavigate('sell')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'sell' ? 'text-rushb-gold' : 'text-gray-500 hover:text-white'} transition-colors`}
        >
          <Repeat className="w-6 h-6" />
          <span>出售</span>
        </button>
        <button
          onClick={() => onNavigate('profile')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-rushb-gold' : 'text-gray-500 hover:text-white'} transition-colors`}
        >
          <User className="w-6 h-6" />
          <span>我</span>
        </button>
      </div>
    </div>
  );
}
