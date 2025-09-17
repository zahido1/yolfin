import { useNavigate } from "react-router-dom";
import { useState } from "react";

const LoginPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate 1 second delay
    setTimeout(() => {
      setLoading(false);
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f1436] p-4">
      <div className="w-full max-w-md p-8 bg-[#1a1f47] rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold mb-6 text-center text-indigo-400">Giriş Yap</h2>
        
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-gray-400 mb-1">E-posta</label>
            <input
              type="email"
              placeholder="E-posta giriniz"
              className="w-full p-3 rounded-lg bg-[#0f1436] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-400 mb-1">Şifre</label>
            <input
              type="password"
              placeholder="Şifre giriniz"
              className="w-full p-3 rounded-lg bg-[#0f1436] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg font-semibold flex justify-center items-center gap-2 transition disabled:opacity-70"
          >
            {loading && (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            )}
            {loading ? "Giriş Yapılıyor..." : "Giriş Yap"}
          </button>
        </form>

        <div className="mt-6 text-center text-gray-400">
          Hesabınız yok mu?{" "}
          <span
            className="text-indigo-400 cursor-pointer hover:underline"
            onClick={() => navigate("/register")}
          >
            Kayıt Ol
          </span>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          © 2025 Yolfin. Tüm hakları saklıdır.
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
