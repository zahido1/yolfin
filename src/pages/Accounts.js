import { Bank, CreditCard, PiggyBank, Wallet } from "lucide-react";

const accountsData = [
  {
    name: "Garanti BBVA",
    type: "Banka Hesabı",
    balance: "₺120,450",
    number: "TR12 3456 7890 1234 5678 9012",
  },
  {
    name: "Yapı Kredi",
    type: "Banka Hesabı",
    balance: "₺80,750",
    number: "TR98 7654 3210 9876 5432 1098",
  },
  {
    name: "Mastercard Gold",
    type: "Kredi Kartı",
    balance: "₺20,300",
    number: "**** **** **** 1234",
  },
  {
    name: "Cüzdan",
    type: "Yolfin Cüzdanı",
    balance: "₺240,350",
    number: "-",
  },
];

const AccountsPage = () => {
  return (
    <div className="flex-1 bg-[#0f1436] text-gray-100 p-6 overflow-y-auto">
      {/* Header */}
      <h2 className="text-xl font-semibold mb-2">Hesaplarım</h2>
      <p className="text-gray-400 mb-6">Bağlı hesaplarınızı ve kart bakiyelerinizi yönetin.</p>

      {/* Accounts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {accountsData.map((account, i) => (
          <div
            key={i}
            className="bg-[#1a1f47] p-6 rounded-xl shadow flex flex-col justify-between"
          >
            <div className="flex items-center gap-3 mb-4">
              {account.type === "Banka Hesabı" && <PiggyBank size={24} className="text-blue-400" />}
              {account.type === "Kredi Kartı" && <CreditCard size={24} className="text-yellow-400" />}
              {account.type === "Yolfin Cüzdanı" && <Wallet size={24} className="text-green-400" />}
              <h3 className="font-semibold">{account.name}</h3>
            </div>
            <p className="text-gray-400 text-sm">Tür: {account.type}</p>
            <p className="text-white text-2xl font-bold mt-2">{account.balance}</p>
            <p className="text-gray-400 text-sm mt-1">Hesap/Kart: {account.number}</p>
            <div className="flex gap-2 mt-4">
              <button className="bg-indigo-500 hover:bg-indigo-600 px-3 py-2 rounded-lg font-medium flex-1">
                Para Yatır
              </button>
              <button className="bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-lg font-medium flex-1">
                Para Çek
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Add Account */}
      <div className="mt-6 bg-[#1a1f47] p-4 rounded-xl shadow text-center">
        <button className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-semibold">
          + Yeni Hesap Ekle
        </button>
      </div>
    </div>
  );
};

export default AccountsPage;
