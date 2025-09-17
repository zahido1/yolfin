import { Mail, MessageCircle, Phone, HelpCircle } from "lucide-react";

const faqData = [
  { question: "Bankamı nasıl bağlayabilirim?", answer: "Hesaplar > Yeni Hesap Ekle bölümüne gidin ve adımları takip edin." },
  { question: "Hibe başvurusu nasıl yapabilirim?", answer: "Fonlar sayfasına gidin ve uygun hibeleri kontrol edin. 'Başvur' butonuna tıklayın." },
  { question: "Şifremi nasıl sıfırlarım?", answer: "Ayarlar > Güvenlik bölümünden şifrenizi güvenli bir şekilde güncelleyebilirsiniz." },
  { question: "Ödemeleri otomatik planlayabilir miyim?", answer: "Evet, Cüzdanım sayfasında tekrar eden transferler ve ödemeler ayarlayabilirsiniz." },
];

const categories = ["Hesap Yönetimi", "Fonlar & Hibeler", "Cüzdan & İşlemler", "Güvenlik & Ayarlar", "Teknik Destek"];

const HelpCentrePage = () => {
  return (
    <div className="flex-1 bg-[#0f1436] text-gray-100 p-6 overflow-y-auto">
      {/* Header */}
      <h2 className="text-xl font-semibold mb-2">Yardım Merkezi</h2>
      <p className="text-gray-400 mb-6">
        Sorularınıza yanıt bulun veya <span className="font-bold text-white">destek ekibimizle iletişime geçin</span>.
      </p>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Yardım konularında ara..."
          className="w-full p-3 rounded-lg bg-[#1a1f47] text-white placeholder-gray-400 text-sm"
        />
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
        {categories.map((cat, i) => (
          <div key={i} className="bg-[#1a1f47] p-4 rounded-xl text-center hover:bg-indigo-500 cursor-pointer transition">
            <HelpCircle size={24} className="mx-auto mb-2 text-indigo-400" />
            <p className="text-sm font-medium">{cat}</p>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="bg-[#1a1f47] p-6 rounded-xl shadow mb-6">
        <h3 className="font-semibold mb-4">Sıkça Sorulan Sorular</h3>
        <div className="space-y-4">
          {faqData.map((faq, i) => (
            <div key={i} className="bg-[#0f1436] p-4 rounded-lg">
              <p className="font-medium text-white">{faq.question}</p>
              <p className="text-gray-400 text-sm mt-1">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Support */}
      <div className="bg-[#1a1f47] p-6 rounded-xl shadow text-center">
        <h3 className="font-semibold mb-4">Destek ile İletişime Geçin</h3>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <button className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-lg flex items-center gap-2 justify-center">
            <Mail size={18} /> E-posta Desteği
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg flex items-center gap-2 justify-center">
            <MessageCircle size={18} /> Canlı Destek
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg flex items-center gap-2 justify-center">
            <Phone size={18} /> Telefon Desteği
          </button>
        </div>
      </div>
    </div>
  );
};

export default HelpCentrePage;
