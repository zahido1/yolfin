import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";

// Pages
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Wallet from "./pages/Wallet";
import Accounts from "./pages/Accounts";
import Settings from "./pages/Settings";
import Isletmem from "./pages/Isletmem";
import HelpCentre from "./pages/HelpCentre";

// New Swoop-like features
import Funds from "./pages/Funds";
import Investment from "./pages/Investment";
import Grants from "./pages/Grants";
import Savings from "./pages/Savings";

// Auth pages
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth routes */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected routes */}
        <Route
          path="/*"
          element={
            <div className="flex h-screen">
              <Sidebar />
              <div className="flex-1 bg-[#0f1436] text-white overflow-y-auto">
                <Routes>
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="analytics" element={<Analytics />} />
                  <Route path="wallet" element={<Wallet />} />
                  <Route path="accounts" element={<Accounts />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="help" element={<HelpCentre />} />
                  <Route path="funds" element={<Funds />} />
                  <Route path="investment" element={<Investment />} />
                  <Route path="grants" element={<Grants />} />
                  <Route path="savings" element={<Savings />} />
                  <Route path="isletmem" element={<Isletmem />} />
                </Routes>
              </div>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
