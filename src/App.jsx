import { BrowserRouter, Routes, Route } from "react-router-dom";

import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Contact from "./pages/Contact";

import B2BSection from "./components/B2BSection";
import D2CSection from "./components/D2CSection";
import FeaturesSection from "./components/FeaturesSection";
import HowItWorks from "./components/HowItWorks";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import "./website-refresh.css";

function Home() {
  return (
    <>
      <Dashboard />
      <B2BSection />
      <D2CSection />
      <FeaturesSection />
      <HowItWorks />
      <Footer />
      <Chatbot />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Topbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;