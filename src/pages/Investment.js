import { useState } from "react";

const exampleInvestment = [
  { id: 1, name: "Borsa İstanbul Hisse Senedi", description: "Türkiye’nin önde gelen şirketlerine yatırım.", amount: "₺50,000+", eligibility: "High", recommended: true },
  { id: 2, name: "Eurobond Yatırımı", description: "Döviz cinsi tahvil yatırımı.", amount: "₺200,000+", eligibility: "Medium", recommended: false },
  { id: 3, name: "Altın Katılım Fonu", description: "Altına dayalı katılım fonu.", amount: "₺10,000+", eligibility: "High", recommended: false },
  { id: 4, name: "Girişim Sermayesi Yatırım Fonu", description: "Startuplara yatırım imkanı.", amount: "₺500,000+", eligibility: "Low", recommended: false },
  { id: 5, name: "Mevduat Hesabı", description: "Kısa vadeli TL mevduat yatırımı.", amount: "₺5,000+", eligibility: "High", recommended: false },
];



const Investment = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  
  const handleApplyRecommended = (fund) => {
    // Yolfin önerileri ve eligible kısım
    setPopupMessage("Yolfin tüm gerekli belgeleri entegre etti. Başvurunun başarı oranını %90 olarak tahmin ediyoruz. Yolfin senin için otomatik başvursun mu?");
    setShowPopup(true);
  };
  
  const handleApplyAllInvestment = (fund) => {
    // All Investment kısmı, eksik belge durumunu simüle et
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
        <h3 className="text-xl font-semibold mb-2">yolfin diyor ki, bu fon tam sana göre! 👇</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exampleInvestment.filter(f => f.recommended).map(fund => (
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

      {/* Eligible Investment */}
      <section className="mb-8">
        <h3 className="text-xl font-semibold mb-2">Uygun Fonlar</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exampleInvestment.filter(f => f.eligibility !== "Low" && !f.recommended).map(fund => (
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

      {/* All Investment */}
      <section>
        <h3 className="text-xl font-semibold mb-2">Tüm Fonlar</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exampleInvestment.map(fund => (
            <div key={fund.id} className="bg-[#1a1f47] p-4 rounded-xl shadow flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-bold">{fund.name}</h4>
                <p className="text-gray-400 text-sm mt-1">{fund.description}</p>
                <p className="text-gray-300 text-sm mt-2">Tutar aralığı: {fund.amount}</p>
                <p className="text-sm mt-2 text-gray-400">Uygunluk: {fund.eligibility}</p>
              </div>
              <button
                onClick={() => handleApplyAllInvestment(fund)}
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
                Yes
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

export default Investment;
