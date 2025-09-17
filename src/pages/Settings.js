import { Sun, Moon, Lock, Bell, User, LogOut } from "lucide-react";

const SettingsPage = () => {
  return (
    <div className="flex-1 bg-[#0f1436] text-gray-100 p-6 overflow-y-auto">
      {/* Header */}
      <h2 className="text-xl font-semibold mb-2">Ayarlar</h2>
      <p className="text-gray-400 mb-6">Yolfin deneyiminizi özelleştirin.</p>

      {/* Profile Settings */}
      <div className="bg-[#1a1f47] p-6 rounded-xl shadow mb-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <User size={20} /> Profil
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-gray-400 text-sm">Tam Ad</label>
            <input
              type="text"
              defaultValue="Zahid Abdullayev"
              className="w-full mt-1 p-2 rounded-md bg-[#0f1436] text-white text-sm"
            />
          </div>
          <div>
            <label className="text-gray-400 text-sm">E-posta</label>
            <input
              type="email"
              defaultValue="ali@example.com"
              className="w-full mt-1 p-2 rounded-md bg-[#0f1436] text-white text-sm"
            />
          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-[#1a1f47] p-6 rounded-xl shadow mb-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Lock size={20} /> Güvenlik
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-gray-400 text-sm">Parolayı Değiştir</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full mt-1 p-2 rounded-md bg-[#0f1436] text-white text-sm"
            />
          </div>
          <div className="flex flex-col justify-end">
            <label className="flex items-center justify-between mt-5 md:mt-0 cursor-pointer">
              <span className="text-gray-300 text-sm">İki Faktörlü Kimlik Doğrulamayı Etkinleştir</span>
              {/* Sliding toggle */}
              <div className="relative">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-700 rounded-full peer-checked:bg-indigo-500 transition"></div>
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-5"></div>
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* Notifications Settings */}
      <div className="bg-[#1a1f47] p-6 rounded-xl shadow mb-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Bell size={20} /> Bildirimler
        </h3>
        <div className="flex flex-col gap-4 text-sm text-gray-300">
          {["E-posta", "SMS", "Push"].map((type, i) => (
            <label key={i} className="flex items-center justify-between cursor-pointer">
              {type} Bildirimleri
              {/* Sliding toggle */}
              <div className="relative">
                <input type="checkbox" className="sr-only peer" defaultChecked={type !== "SMS"} />
                <div className="w-11 h-6 bg-gray-700 rounded-full peer-checked:bg-indigo-500 transition"></div>
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-5"></div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Appearance */}
      <div className="bg-[#1a1f47] p-6 rounded-xl shadow mb-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Sun size={20} /> Görünüm
        </h3>
        <div className="flex gap-4 items-center">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600">
            <Sun size={18} /> Açık Mod
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600">
            <Moon size={18} /> Koyu Mod
          </button>
        </div>
      </div>

      {/* Save Changes */}
      <div className="text-center mt-6 flex flex-col gap-3">
        <button className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-semibold">
          Değişiklikleri Kaydet
        </button>
        <button className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2">
          <LogOut size={18} /> Çıkış Yap
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
