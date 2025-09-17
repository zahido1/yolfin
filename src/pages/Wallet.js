import { ArrowUpRight, ArrowDownRight, Plus, Minus, CreditCard, ShoppingCart, Gift } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const transactions = [
  { name: "Tedarikçiye Ödeme", date: "12 Eyl 2025", amount: "-₺1,200", type: "expense" },
  { name: "Fatura Ödemesi Alındı", date: "10 Eyl 2025", amount: "+₺5,000", type: "income" },
  { name: "Abonelik Ücreti", date: "08 Eyl 2025", amount: "-₺200", type: "expense" },
  { name: "Hibe Alındı", date: "05 Eyl 2025", amount: "+₺15,000", type: "income" },
  { name: "Ofis Malzemeleri", date: "02 Eyl 2025", amount: "-₺450", type: "expense" },
];

const spendingData = [
  { name: "Operasyonlar", value: 30000, icon: <CreditCard size={16} /> },
  { name: "Pazarlama", value: 15000, icon: <ShoppingCart size={16} /> },
  { name: "Maaşlar", value: 40000, icon: <Gift size={16} /> },
  { name: "Diğer", value: 5000, icon: <CreditCard size={16} /> },
];

const COLORS = ["#60a5fa", "#34d399", "#f87171", "#fbbf24"];

const WalletPage = () => {
  return (
    <div className="flex-1 bg-[#0f1436] text-gray-100 p-6 overflow-y-auto">
      {/* Header */}
      <h2 className="text-xl font-semibold mb-2">Cüzdanım</h2>
      <p className="text-gray-400 mb-6">Fonlarınızı yönetin ve işlemlerinizi takip edin.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Wallet + Manage Funds merged */}
        <div className="col-span-1 md:col-span-2">
          <div className="bg-[#1a1f47] rounded-xl shadow p-6 flex flex-col justify-between">
            {/* Balance Section */}
            <div className="mb-4 p-4 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600">
              <h3 className="text-sm text-gray-100">Cüzdan Bakiyesi</h3>
              <p className="text-3xl font-bold text-white mt-2">₺240,350</p>
              <span className="flex items-center gap-1 text-green-200 text-sm mt-1">
                <ArrowUpRight size={14} /> +%3,5 Bu Ay
              </span>
            </div>

            {/* Manage Funds Buttons */}
            <div className="flex gap-3 mt-4">
              <button className="flex-1 bg-indigo-500 hover:bg-indigo-600 p-3 rounded-lg flex items-center justify-center gap-2">
                <Plus size={16} /> Fon Ekle
              </button>
              <button className="flex-1 bg-red-500 hover:bg-red-600 p-3 rounded-lg flex items-center justify-center gap-2">
                <Minus size={16} /> Para Çek
              </button>
              <button className="flex-1 bg-gray-700 hover:bg-gray-600 p-3 rounded-lg flex items-center justify-center gap-2">
                Transfer
              </button>
            </div>
          </div>
        </div>

        {/* Spending Distribution chart */}
        <div className="col-span-1">
          <div className="bg-[#1a1f47] p-6 rounded-xl shadow">
            <h3 className="font-semibold mb-4">Harcamalar Dağılımı</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={spendingData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={90}
                  paddingAngle={5}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {spendingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: "#1a1f47", border: "none", color: "#fff" }}
                  labelStyle={{ color: "#fff" }}
                  itemStyle={{ color: "#fff" }}
                  formatter={(value) => `₺${value.toLocaleString()}`}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-[#1a1f47] p-4 rounded-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">Son İşlemler</h3>
          <input
            type="text"
            placeholder="Ara..."
            className="bg-[#0f1436] text-sm text-gray-300 px-3 py-1 rounded-md"
          />
        </div>
        <div className="space-y-2">
          {transactions.map((tx, i) => (
            <div
              key={i}
              className="flex justify-between items-center p-3 bg-[#0f1436] rounded-lg hover:bg-[#1a1f47] transition"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`p-2 rounded-full ${
                    tx.type === "income" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {tx.type === "income" ? <Plus size={16} /> : <Minus size={16} />}
                </div>
                <div className="flex flex-col">
                  <span className="font-medium">{tx.name}</span>
                  <span className="text-gray-400 text-xs">{tx.date}</span>
                </div>
              </div>
              <span className={`font-semibold ${tx.type === "income" ? "text-green-400" : "text-red-400"}`}>
                {tx.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WalletPage;
