import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const analyticsTrends = [
  { month: "Oca", revenue: 500000, expenses: 320000 },
  { month: "Şub", revenue: 470000, expenses: 280000 },
  { month: "Mar", revenue: 520000, expenses: 350000 },
  { month: "Nis", revenue: 480000, expenses: 300000 },
  { month: "May", revenue: 550000, expenses: 400000 },
  { month: "Haz", revenue: 530000, expenses: 360000 },
  { month: "Tem", revenue: 570000, expenses: 420000 },
  { month: "Ağu", revenue: 540000, expenses: 380000 },
];

const investmentBreakdown = [
  { name: "Sermaye", value: 400000 },
  { name: "Borç", value: 250000 },
  { name: "Hibeler", value: 150000 },
];

const COLORS = ["#60a5fa", "#34d399", "#f87171"];

const AnalyticsPage = () => {
  return (
    <div className="flex-1 bg-[#0f1436] text-gray-100 p-6 overflow-y-auto">
      {/* Header */}
      <h2 className="text-xl font-semibold mb-2">Analitik Genel Bakış</h2>
      <p className="text-gray-400 mb-6">İşiniz için <span className="font-bold text-white">kritik içgörüler</span> ve trendler.</p>

      {/* Top Metrics */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-[#1a1f47] p-4 rounded-xl shadow">
          <h3 className="text-sm text-gray-400">Aylık Gelir</h3>
          <p className="text-2xl font-bold text-green-400">₺540,000</p>
          <span className="text-green-400 flex items-center gap-1 text-sm">
            <ArrowUpRight size={14} /> <span className="font-bold">+2,4%</span>
          </span>
        </div>
        <div className="bg-[#1a1f47] p-4 rounded-xl shadow">
          <h3 className="text-sm text-gray-400">Aylık Giderler</h3>
          <p className="text-2xl font-bold text-red-400">₺380,000</p>
          <span className="text-red-400 flex items-center gap-1 text-sm">
            <ArrowDownRight size={14} /> <span className="font-bold">-1,6%</span>
          </span>
        </div>
        <div className="bg-[#1a1f47] p-4 rounded-xl shadow">
          <h3 className="text-sm text-gray-400">Net Kar</h3>
          <p className="text-2xl font-bold text-green-400">₺160,000</p>
          <span className="text-green-400 flex items-center gap-1 text-sm">
            <ArrowUpRight size={14} /> <span className="font-bold">+3,2%</span>
          </span>
        </div>
      </div>

      {/* Revenue vs Expenses Chart */}
      <div className="bg-[#1a1f47] p-4 rounded-xl mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">Gelir & Gider Trendleri</h3>
          <select className="bg-[#0f1436] text-gray-300 px-3 py-1 rounded-md text-sm">
            <option>2025</option>
            <option>2024</option>
            <option>2023</option>
          </select>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={analyticsTrends}>
            <XAxis dataKey="month" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip contentStyle={{ backgroundColor: "#1a1f47", border: "none", color: "#fff" }} />
            <Line type="monotone" dataKey="revenue" stroke="#60a5fa" strokeWidth={3} name="Gelir" />
            <Line type="monotone" dataKey="expenses" stroke="#a78bfa" strokeWidth={3} name="Gider" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Investment Breakdown */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-[#1a1f47] p-4 rounded-xl">
  <h3 className="font-semibold mb-4">Yatırım Dağılımı</h3>
  <ResponsiveContainer width="100%" height={250}>
    <PieChart>
      <Pie
        data={investmentBreakdown}
        dataKey="value"
        nameKey="name"
        innerRadius={40}
        outerRadius={80}
        paddingAngle={5}
        label={({ name, percent, value }) => `${name}: ₺${value.toLocaleString()} (${(percent*100).toFixed(1)}%)`}
      >
        {investmentBreakdown.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip
        formatter={(value, name) => [`₺${value.toLocaleString()}`, name]}
        contentStyle={{ backgroundColor: "#1a1f47", border: "none", color: "#fff" }}
      />
    </PieChart>
  </ResponsiveContainer>
</div>


        <div className="bg-[#1a1f47] p-4 rounded-xl">
          <h3 className="font-semibold mb-4">Ana İçgörüler</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>✔ Gelir <span className="font-bold text-green-400">%2,4</span> arttı (geçen aya göre)</li>
            <li>✔ Giderler <span className="font-bold text-red-400">%-1,6</span> azaldı (optimize edilmiş operasyonlar)</li>
            <li>✔ Sermaye yatırımları bu çeyrekte <span className="font-bold text-green-400">%5</span> büyüdü</li>
            <li>✔ Kredi ödemeleri <span className="font-bold text-white">zamanında</span>, gecikmiş yok</li>
            <li>✔ Mevcut hibeler: <span className="font-bold text-green-400">₺120,000</span>’e kadar başvurabilirsiniz</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
