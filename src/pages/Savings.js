import { useState } from "react";

const exampleSavings = [
  { 
    id: 1, 
    name: "KOBİ Anında Finansman (Türkiye Finans)", 
    description: "TL cinsinden, dijital kanallarda kullanabileceğiniz nakit kredi limiti. Maksimum 3.000.000 TL.", 
    amount: "₺100.000 - ₺3.000.000", 
    eligibility: "Medium", 
    recommended: true 
  },
  { 
    id: 2, 
    name: "Taksitli Ticari Kredi (DenizBank)", 
    description: "Çalışma sermayesi ihtiyacı için 36 aya varan vadelerle.", 
    amount: "₺50.000 - ₺1.000.000", 
    eligibility: "High", 
    recommended: false 
  },
  { 
    id: 3, 
    name: "KOBİ İhtiyaç Kredisi (Garanti BBVA)", 
    description: "İhtiyaca özel ticari ihtiyaç kredisi; 1-36 ay arasında vade.", 
    amount: "₺10.000 - ₺500.000", 
    eligibility: "High", 
    recommended: false 
  },
  { 
    id: 4, 
    name: "Anında Kredi (Fibabanka)", 
    description: "Sabitleştirilmiş faiz oranı ve hızlı onay; operasyonel nakit ihtiyaçları için.", 
    amount: "₺20.000 - ₺300.000", 
    eligibility: "Medium", 
    recommended: false 
  },
  { 
    id: 5, 
    name: "KGF Teminatlı Kredi Destek Paketi", 
    description: "Teminat sıkıntısı olan KOBİ’ler için devlet destekli kefalet sistemi.", 
    amount: "₺50.000 - ₺2.000.000", 
    eligibility: "Low-Medium", 
    recommended: false 
  },
];





const Savings = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  
  const handleApplyRecommended = (fund) => {
    // Yolfin önerileri ve eligible kısım
    setPopupMessage("Yolfin tüm gerekli belgeleri entegre etti. Başvurunun başarı oranını %90 olarak tahmin ediyoruz. Yolfin senin için otomatik başvursun mu?");
    setShowPopup(true);
  };
  
  const handleApplyAllSavings = (fund) => {
    // All Savings kısmı, eksik belge durumunu simüle et
    setPopupMessage("Bazı belgelerin Yolfin'de eksik olabilir, bu fondan başvurman için uygun olmayabilirsin. Manuel devam etmek ister misin?");
    setShowPopup(true);
  };
  
  const closePopup = () => {
    setShowPopup(false);
    setPopupMessage("");
  };
  
  return (
    <div className="p-6 bg-[#0f1436] text-gray-100 min-h-screen">
      {/* Başlık */}
      <h2 className="text-2xl font-bold mb-4">Fonlar</h2>

      {/* Yolfin says it perfectly suits for you! */}
      <section className="mb-8">
        <h3 className="text-xl font-semibold mb-2">Sen hiç zahmet etme, yolfin hemen başvurunu yapıyor! 👌</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exampleSavings.filter(f => f.recommended).map(fund => (
            <div key={fund.id} className="bg-[#1a1f47] p-4 rounded-xl shadow flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-bold">{fund.name}</h4>
                <p className="text-gray-400 text-sm mt-1">{fund.description}</p>
                <p className="text-gray-300 text-sm mt-2">Tutar aralığı: {fund.amount}</p>
              </div>
              <button
                onClick={() => handleApplyRecommended(fund)}
                className="mt-4 self-start bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-lg text-white font-medium"
              >
                Hemen Başvur
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Eligible Savings */}
      <section className="mb-8">
        <h3 className="text-xl font-semibold mb-2">Uygun Fonlar</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exampleSavings.filter(f => f.eligibility !== "Low" && !f.recommended).map(fund => (
            <div key={fund.id} className="bg-[#1a1f47] p-4 rounded-xl shadow flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-bold">{fund.name}</h4>
                <p className="text-gray-400 text-sm mt-1">{fund.description}</p>
                <p className="text-gray-300 text-sm mt-2">Tutar aralığı: {fund.amount}</p>
              </div>
              <button
                onClick={() => handleApplyRecommended(fund)}
                className="mt-4 self-start bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-lg text-white font-medium"
              >
                Hemen Başvur
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* All Savings */}
      <section>
        <h3 className="text-xl font-semibold mb-2">Tüm Fonlar</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exampleSavings.map(fund => (
            <div key={fund.id} className="bg-[#1a1f47] p-4 rounded-xl shadow flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-bold">{fund.name}</h4>
                <p className="text-gray-400 text-sm mt-1">{fund.description}</p>
                <p className="text-gray-300 text-sm mt-2">Tutar aralığı: {fund.amount}</p>
                <p className="text-sm mt-2 text-gray-400">Uygunluk: {fund.eligibility}</p>
              </div>
              <button
                onClick={() => handleApplyAllSavings(fund)}
                className="mt-4 self-start bg-gray-600 hover:bg-gray-500 px-4 py-2 rounded-lg text-white font-medium"
              >
                Hemen Başvur
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-[#1a1f47] p-6 rounded-lg max-w-md w-full text-gray-100">
            <p className="mb-6">{popupMessage}</p>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => {
                  // Eğer önerilen fon ise ve "Evet" seçilmişse
                  // burda senin logic ile başvuru yaptığını simüle et
                  alert("Başvurun başarıyla alındı!"); 
                  closePopup();
                }}
                className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-lg text-white font-medium"
              >
                Evet
              </button>
              <button
                onClick={closePopup}
                className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-white font-medium"
              >
                Hayır
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Savings;
