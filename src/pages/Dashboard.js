import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";

const analyticsData = [
  { month: "Oca", funding: 32000, expenses: 22000 },
  { month: "Şub", funding: 28000, expenses: 19000 },
  { month: "Mar", funding: 35000, expenses: 25000 },
  { month: "Nis", funding: 30000, expenses: 21000 },
  { month: "May", funding: 40000, expenses: 30000 },
  { month: "Haz", funding: 36000, expenses: 26000 },
  { month: "Tem", funding: 42000, expenses: 32000 },
  { month: "Ağu", funding: 38000, expenses: 28000 },
];

const fundingData = [
  { name: "Banka Kredisi", date: "20 Nis 2025", amount: "₺200,000", status: "Onaylandı" },
  { name: "Tedarikçi Ödemesi", date: "19 Nis 2025", amount: "₺50,000", status: "Onaylandı" },
  { name: "Melek Yatırım", date: "10 Nis 2025", amount: "₺120,000", status: "Beklemede" },
  { name: "Hibe Desteği", date: "01 Nis 2025", amount: "₺80,000", status: "Onaylandı" },
];

const insightsData = [{ name: "Tasarruf", value: 75, fill: "#6366f1" }];
const COLORS = ["#34d399", "#f87171", "#60a5fa"];

const Dashboard = () => {
  return (
    <div className="flex-1 bg-[#0f1436] text-gray-100 p-6 overflow-y-auto">
      {/* Welcome */}
      <h2 className="text-xl font-semibold">Yeniden Hoşgeldiniz, Zahid 👋</h2>
      <p className="text-gray-400 mb-6">Bugün neler olduğuna bir göz atalım.</p>

      {/* Top Cards */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-[#1a1f47] p-4 rounded-xl shadow flex flex-col">
          <h3 className="text-sm text-gray-400">Uygun Fon</h3>
          <p className="text-2xl font-bold text-white">₺632,000</p>
          <span className="text-green-400 flex items-center gap-1 text-sm mt-1">
            <ArrowUpRight size={14}/> 1,29%
          </span>
        </div>
        <div className="bg-[#1a1f47] p-4 rounded-xl shadow flex flex-col">
          <h3 className="text-sm text-gray-400">Optimize Edilen Giderler</h3>
          <p className="text-2xl font-bold text-white">₺420,500</p>
          <span className="text-red-400 flex items-center gap-1 text-sm mt-1">
            <ArrowDownRight size={14}/> 0,89%
          </span>
        </div>
      </div>

      {/* Analytics + Loan Status */}
      <div className="grid grid-cols-3 gap-6">
        {/* Analytics */}
        <div className="col-span-2 bg-[#1a1f47] p-4 rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Analitik</h3>
            <select className="bg-[#0f1436] text-gray-300 px-3 py-1 rounded-md text-sm">
              <option>2025</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={analyticsData}>
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ backgroundColor: "#1a1f47", border: "none", color: "#fff" }} />
              <Legend wrapperStyle={{ color: "#fff" }} />
              <Bar dataKey="funding" fill="#60a5fa" name="Alınan Fon" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" fill="#a78bfa" name="Giderler & Kredi Ödemeleri" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Loan Status */}
        <div className="bg-[#1a1f47] p-4 rounded-xl">
          <h3 className="font-semibold mb-2">Kredi Durumu</h3>
          <p className="text-sm text-gray-400">Mevcut Kredi Bakiyesi:</p>
          <p className="text-lg font-bold">₺100,000</p>
          <p className="text-sm text-gray-400 mt-2">Bir sonraki ödeme:</p>
          <p className="text-lg font-bold">₺5,000 - 25/09</p>
          <div className="flex flex-col gap-2 mt-4">
            <button className="bg-indigo-500 hover:bg-indigo-600 px-3 py-2 rounded-lg font-medium">
              Kredileri Yönet
            </button>
            <button className="bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-lg font-medium">
              Fon Transferi
            </button>
          </div>
        </div>
      </div>

      {/* Funding & Expenses + Insights */}
      <div className="grid grid-cols-3 gap-6 mt-6">
        {/* Funding & Expenses */}
        <div className="col-span-2 bg-[#1a1f47] p-4 rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Fonlar & Giderler</h3>
            <input
              type="text"
              placeholder="Ara..."
              className="bg-[#0f1436] text-sm text-gray-300 px-3 py-1 rounded-md"
            />
          </div>
          <div className="space-y-2">
            {fundingData.map((row, i) => (
              <div
                key={i}
                className="flex justify-between items-center bg-[#1c214b] p-3 rounded-lg hover:bg-[#22274f] transition"
              >
                <div>
                  <p className="font-medium text-white">{row.name}</p>
                  <p className="text-gray-400 text-xs">{row.date}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className={`font-semibold ${row.status === "Onaylandı" ? "text-green-400" : "text-yellow-400"}`}>
                    {row.amount}
                  </p>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      row.status === "Onaylandı"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-yellow-500/20 text-yellow-400"
                    }`}
                  >
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insights */}
        <div className="bg-[#1a1f47] p-6 rounded-xl flex flex-col justify-center">
          <h3 className="font-semibold mb-0">AI Finansal Öngörüler</h3>
         <div className="relative w-full h-72 flex items-center justify-center bg-[#1a1f47] p-2 rounded-xl">
  <ResponsiveContainer width="100%" height="100%">
    <RadialBarChart
      cx="50%"
      cy="50%"
      innerRadius="60%"
      outerRadius="100%"
      barSize={25}
      startAngle={180}
      endAngle={0}
      data={insightsData}
    >
      <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
      <RadialBar background dataKey="value" cornerRadius={10} fill="#6366f1" />
    </RadialBarChart>
  </ResponsiveContainer>

  {/* Center Label */}
  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
    <p className="text-3xl font-bold">%75</p>
    <p className="text-sm text-gray-400">Aylık Tasarruf</p>
  </div>
</div>

          <div className="mt-0 space-y-1 text-sm">
            <p className="text-green-400">✔ Bu ay ₺20,500 tasarruf ettiniz</p>
            <p className="text-gray-300">Yeni hibe mevcut: ₺105,000 başvurabilirsiniz</p>
            <p className="text-gray-300">
              İşletme kredi puanınız <span className="text-green-400">750 (İyi)</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
