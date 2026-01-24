import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import Main from "./pages/Main";
import Login from "./pages/Login";
import Home from "./pages/Home";
import About from "./pages/About";
import Kharif from "./pages/Kharif";
import Rabi from "./pages/Rabi";
import Weather from "./pages/Weather";
import MarketPrices from "./pages/MarketPrices";
import Schemes from "./pages/Schemes";
import Agrochemicals from "./pages/Agrochemicals";

import "./pages/season.css";
import "./main.css";

function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // IMPORTANT FLAG: prevents auto redirect during registration
  const [isRegistering, setIsRegistering] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setCheckingAuth(false);
    });

    return () => unsubscribe();
  }, []);

  if (checkingAuth) {
    return <div style={{ textAlign: "center" }}>Loading...</div>;
  }

  return (
    <Routes>
      {/* Root should always show Main page */}
      <Route path="/" element={<Main />} />

      {/* Login */}
      <Route
        path="/login"
        element={
          // if user is logged in and NOT registering, go to home
          user && !isRegistering ? (
            <Navigate to="/home" replace />
          ) : (
            <Login setIsRegistering={setIsRegistering} />
          )
        }
      />

      {/* Protected */}
      <Route
        path="/*"
        element={user ? <MainLayout /> : <Navigate to="/login" replace />}
      />
    </Routes>
  );
}

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Navbar onToggleSidebar={() => setSidebarOpen((p) => !p)} />
      <div className="app-layout">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="main-content" onClick={() => setSidebarOpen(false)}>
          <Routes>
            <Route path="home" element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="kharif" element={<Kharif />} />
            <Route path="rabi" element={<Rabi />} />
            <Route path="weather" element={<Weather />} />
            <Route path="market-prices" element={<MarketPrices />} />
            <Route path="schemes" element={<Schemes />} />
            <Route path="agrochemicals" element={<Agrochemicals />} />
            <Route path="*" element={<Navigate to="home" replace />} />
          </Routes>

          <Footer />
        </main>
      </div>
    </>
  );
}

export default App;
