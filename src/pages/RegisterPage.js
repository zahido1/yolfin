import { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    isletme: "",
    naceKodu: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Şu an sadece yönlendiriyoruz
    navigate("/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0f1436] p-4">
      <div className="bg-[#1a1f47] p-8 rounded-xl w-full max-w-md shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-white text-center">Kayıt Ol</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-400">Ad</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Adınızı girin"
              className="w-full p-3 mt-1 rounded-lg bg-[#0f1436] text-white placeholder-gray-400"
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-400">Soyad</label>
            <input
              type="text"
              name="surname"
              value={formData.surname}
              onChange={handleChange}
              placeholder="Soyadınızı girin"
              className="w-full p-3 mt-1 rounded-lg bg-[#0f1436] text-white placeholder-gray-400"
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-400">İşletme Adı</label>
            <input
              type="text"
              name="isletme"
              value={formData.isletme}
              onChange={handleChange}
              placeholder="İşletme adınızı girin"
              className="w-full p-3 mt-1 rounded-lg bg-[#0f1436] text-white placeholder-gray-400"
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-400">NACE Kodu</label>
            <input
              type="text"
              name="naceKodu"
              value={formData.naceKodu}
              onChange={handleChange}
              placeholder="Sektör kodunuzu girin"
              className="w-full p-3 mt-1 rounded-lg bg-[#0f1436] text-white placeholder-gray-400"
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-400">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email adresinizi girin"
              className="w-full p-3 mt-1 rounded-lg bg-[#0f1436] text-white placeholder-gray-400"
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-400">Şifre</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Şifrenizi girin"
              className="w-full p-3 mt-1 rounded-lg bg-[#0f1436] text-white placeholder-gray-400"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-500 hover:bg-indigo-600 py-3 rounded-lg font-semibold text-white"
          >
            Kayıt Ol
          </button>
        </form>
        <p className="text-gray-400 text-sm mt-4 text-center">
          Zaten hesabınız var mı?{" "}
          <span
            onClick={() => navigate("/")}
            className="text-indigo-400 cursor-pointer hover:underline"
          >
            Giriş Yap
          </span>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
