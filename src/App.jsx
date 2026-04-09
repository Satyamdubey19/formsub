import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FormModal from "./components/FormModal";
import PaymentPage from "./components/PaymentPage";
import AdminLogin from "./components/AdminLogin";
import AdminPanel from "./components/AdminPanel";

function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Navbar />
      <Hero openModal={() => setIsOpen(true)} />
      {isOpen && <FormModal closeModal={() => setIsOpen(false)} />}
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-panel" element={<AdminPanel />} />
      </Routes>
    </Router>
  );
}

export default App;
