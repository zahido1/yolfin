import { Link, useLocation } from "react-router-dom";
import { 
  Home, BarChart2, Wallet, Settings, Shield, HelpCircle, 
  DollarSign, Briefcase, Gift, PiggyBank, Users 
} from "lucide-react";

const Sidebar = () => {
  const location = useLocation(); // Aktif sayfayı belirlemek için

  const isActive = (path) => location.pathname === path;

  return (
    <div className="w-64 bg-[#0b0f29] text-gray-200 flex flex-col h-screen p-4">
      <h1 className="text-2xl font-bold mb-8 text-indigo-400">yolfin</h1>

      <nav className="flex-1">
        <ul className="space-y-4">
          <li>
            <Link 
              to="/" 
              className={`flex items-center gap-2 p-2 rounded-lg hover:bg-indigo-500 ${isActive('/') ? 'bg-indigo-500' : ''}`}
            >
              <Home size={20} /> Ana Sayfa
            </Link>
          </li>
          <li>
            <Link 
              to="/analytics" 
              className={`flex items-center gap-2 p-2 rounded-lg hover:bg-indigo-500 ${isActive('/analytics') ? 'bg-indigo-500' : ''}`}
            >
              <BarChart2 size={20} /> Analitik
            </Link>
          </li>
          <li>
            <Link 
              to="/wallet" 
              className={`flex items-center gap-2 p-2 rounded-lg hover:bg-indigo-500 ${isActive('/wallet') ? 'bg-indigo-500' : ''}`}
            >
              <Wallet size={20} /> Cüzdanım
            </Link>
          </li>
          <li>
            <Link 
              to="/accounts" 
              className={`flex items-center gap-2 p-2 rounded-lg hover:bg-indigo-500 ${isActive('/accounts') ? 'bg-indigo-500' : ''}`}
            >
              <Briefcase size={20} /> Hesaplar
            </Link>
          </li>
          <li>
            <Link 
              to="/isletmem" 
              className={`flex items-center gap-2 p-2 rounded-lg hover:bg-indigo-500 ${isActive('/isletmem') ? 'bg-indigo-500' : ''}`}
            >
              <Users size={20} /> İşletmem
            </Link>
          </li>
          <li>
            <Link 
              to="/settings" 
              className={`flex items-center gap-2 p-2 rounded-lg hover:bg-indigo-500 ${isActive('/settings') ? 'bg-indigo-500' : ''}`}
            >
              <Settings size={20} /> Ayarlar
            </Link>
          </li>
        </ul>

        <div className="mt-10">
          <h2 className="text-sm uppercase text-gray-400 mb-3">Diğer Seçenekler</h2>
          <ul className="space-y-3">
            <li>
              <Link 
                to="/funds" 
                className={`flex items-center gap-2 p-2 rounded-lg hover:text-indigo-400 ${isActive('/funds') ? 'bg-indigo-500' : ''}`}
              >
                <DollarSign size={20}/> Fonlar
              </Link>
            </li>
            <li>
              <Link 
                to="/investment" 
                className={`flex items-center gap-2 p-2 rounded-lg hover:text-indigo-400 ${isActive('/investment') ? 'bg-indigo-500' : ''}`}
              >
                <Briefcase size={20}/> Yatırımlar
              </Link>
            </li>
            <li>
              <Link 
                to="/grants" 
                className={`flex items-center gap-2 p-2 rounded-lg hover:text-indigo-400 ${isActive('/grants') ? 'bg-indigo-500' : ''}`}
              >
                <Gift size={20}/> Hibeler
              </Link>
            </li>
            <li>
              <Link 
                to="/savings" 
                className={`flex items-center gap-2 p-2 rounded-lg hover:text-indigo-400 ${isActive('/savings') ? 'bg-indigo-500' : ''}`}
              >
                <PiggyBank size={20}/> Krediler
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <div className="space-y-3 mt-auto">
        <Link 
          to="/help" 
          className={`flex items-center gap-2 p-2 rounded-lg hover:bg-indigo-500 ${isActive('/help') ? 'bg-indigo-500' : ''}`}
        >
          <HelpCircle size={20}/> Yardım Merkezi
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
