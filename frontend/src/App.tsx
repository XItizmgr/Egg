import { NavBar } from "./components/NavBar";
import { Route, Routes, useLocation } from "react-router-dom";
import { Home } from "./pages/home";
import { Account } from "./pages/Account";
import { Farm } from "./pages/Farm";
import Footer from "./components/Footer";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { EggDetails } from "./pages/EggDetails";
import Cursed from "./pages/Cursed";
function App() {
  const location = useLocation();
  return (
    <>
      <div className="sticky w-full top-0 z-10">
        <NavBar />
      </div>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/farm" element={<Farm />} />
        <Route path="/cursed" element={<Cursed />} />
        <Route path="/account" element={<Account />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/egg/:id" element={<EggDetails />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
