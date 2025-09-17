import { CreditCard, Briefcase, Users, BarChart2, Edit2, Trash2 } from "lucide-react";

import yapikrediLogo from '../logos/yapikredi.png';
import garantiLogo from '../logos/garanti.png';
import parasutLogo from '../logos/parasut.png';

const mevcutEntegrasyonlar = [
  { name: "YapıKredi", type: "Banka", logo: yapikrediLogo },
  { name: "Garanti BBVA", type: "Banka", logo: garantiLogo },
  { name: "Paraşüt", type: "Muhasebe Fintech", logo: parasutLogo },
];

const IsletmemPage = () => {
  const isletmeAdi = "ABC Teknoloji A.Ş.";
  const sektor = "Yazılım & Teknoloji";
  const krediSkoru = 780;
  const sektorKodu = "NACE 47.11";
  const yillikCiro = 6250000;
  const calisanSayisi = 25;

  return (
    <div className="flex-1 bg-[#0f1436] text-gray-100 p-6 overflow-y-auto">
      <h2 className="text-xl font-semibold mb-1">İşletmem</h2>
      <p className="text-gray-400 mb-6">
        İşletmenizin temel bilgilerini ve bağlı platformları görüntüleyin.
      </p>

      {/* İşletme Bilgi */}
      <div className="bg-[#1a1f47] p-6 rounded-xl shadow mb-6">
        <h3 className="text-lg font-bold text-white">{isletmeAdi}</h3>
        <p className="text-gray-400">
          Sektör: <span className="text-white font-semibold">{sektor}</span>
        </p>
      </div>

      {/* Bilgi Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-[#1a1f47] p-4 rounded-xl shadow flex flex-col items-center">
          <CreditCard size={24} className="text-indigo-400 mb-2" />
          <p className="text-sm text-gray-400">Kredi Skoru</p>
          <p className={`text-2xl font-bold ${krediSkoru >= 700 ? 'text-green-400' : 'text-red-400'}`}>{krediSkoru}</p>
        </div>

        <div className="bg-[#1a1f47] p-4 rounded-xl shadow flex flex-col items-center">
          <Briefcase size={24} className="text-yellow-400 mb-2" />
          <p className="text-sm text-gray-400">Sektör Kodu</p>
          <p className="text-2xl font-bold text-white">{sektorKodu}</p>
        </div>

        <div className="bg-[#1a1f47] p-4 rounded-xl shadow flex flex-col items-center">
          <BarChart2 size={24} className="text-green-400 mb-2" />
          <p className="text-sm text-gray-400">Yıllık Ciro</p>
          <p className="text-2xl font-bold text-white">₺{yillikCiro.toLocaleString()}</p>
        </div>

        <div className="bg-[#1a1f47] p-4 rounded-xl shadow flex flex-col items-center">
          <Users size={24} className="text-pink-400 mb-2" />
          <p className="text-sm text-gray-400">Çalışan Sayısı</p>
          <p className="text-2xl font-bold text-white">{calisanSayisi}</p>
        </div>
      </div>

      {/* Bağlı Platformlar */}
      <div className="bg-[#1a1f47] p-6 rounded-xl shadow mb-6">
        <h3 className="font-semibold mb-4">Bağlı Platformlar</h3>
        <div className="flex flex-wrap gap-4">
          {mevcutEntegrasyonlar.map((plat, i) => (
            <div
              key={i}
              className="flex items-center bg-[#0f1436] p-4 rounded-xl shadow hover:bg-[#1a1f47] transition w-full md:w-1/3 justify-between"
            >
              <div className="flex items-center gap-4">
                <img src={plat.logo} alt={plat.name} className="w-12 h-12 object-contain" />
                <div>
                  <p className="text-white font-bold">{plat.name}</p>
                  <p className="text-gray-300 text-sm">{plat.type}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 rounded hover:bg-gray-700 transition">
                  <Edit2 size={18} className="text-indigo-400" />
                </button>
                <button className="p-2 rounded hover:bg-gray-700 transition">
                  <Trash2 size={18} className="text-red-400" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Integration */}
        <div className="mt-6 text-center">
          <button className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-6 py-3 rounded-xl transition">
            Yeni Entegrasyon Ekle
          </button>
        </div>
      </div>
    </div>
  );
};

export default IsletmemPage;
