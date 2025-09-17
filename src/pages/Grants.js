import { useState } from "react";

const exampleGrants = [
  { id: 1, name: "TÜBİTAK Ar-Ge Proje Hibesi", description: "Teknoloji geliştirme projelerine destek.", amount: "₺100,000-500,000", eligibility: "High", recommended: true },
  { id: 2, name: "KOSGEB Girişimcilik Desteği", description: "Yeni iş kuran girişimcilere destek.", amount: "₺50,000-200,000", eligibility: "Medium", recommended: false },
  { id: 3, name: "AB Erasmus+ Proje Hibesi", description: "Eğitim ve gençlik projelerine destek.", amount: "₺20,000-100,000", eligibility: "High", recommended: false },
  { id: 4, name: "Tarım ve Kırsal Kalkınma Hibesi", description: "Tarım projeleri için destek.", amount: "₺10,000-150,000", eligibility: "Low", recommended: false },
  { id: 5, name: "Sanayi Bakanlığı Yatırım Teşviki", description: "Sanayi yatırımları için teşvik hibesi.", amount: "₺250,000+", eligibility: "Medium", recommended: false },
];


const Grants = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  
  const handleApplyRecommended = (fund) => {
    // Yolfin önerileri ve eligible kısım
    setPopupMessage("Yolfin tüm gerekli belgeleri entegre etti. Başvurunun başarı oranını %90 olarak tahmin ediyoruz. Yolfin senin için otomatik başvursun mu?");
    setShowPopup(true);
  };
  
  const handleApplyAllGrants = (fund) => {
    // All Grants kısmı, eksik belge durumunu simüle et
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
        <h3 className="text-xl font-semibold mb-2">yolfin'e güven, hemen başvur! ✅</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exampleGrants.filter(f => f.recommended).map(fund => (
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

      {/* Eligible Grants */}
      <section className="mb-8">
        <h3 className="text-xl font-semibold mb-2">Uygun Fonlar</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exampleGrants.filter(f => f.eligibility !== "Low" && !f.recommended).map(fund => (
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

      {/* All Grants */}
      <section>
        <h3 className="text-xl font-semibold mb-2">Tüm Fonlar</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exampleGrants.map(fund => (
            <div key={fund.id} className="bg-[#1a1f47] p-4 rounded-xl shadow flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-bold">{fund.name}</h4>
                <p className="text-gray-400 text-sm mt-1">{fund.description}</p>
                <p className="text-gray-300 text-sm mt-2">Tutar aralığı: {fund.amount}</p>
                <p className="text-sm mt-2 text-gray-400">Uygunluk: {fund.eligibility}</p>
              </div>
              <button
                onClick={() => handleApplyAllGrants(fund)}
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

export default Grants;
