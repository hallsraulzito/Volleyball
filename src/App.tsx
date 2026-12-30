import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { TorneioProvider } from "./pages/TorneioContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Historia from "./pages/Historia";
import Regras from "./pages/Regras";
import Posicoes from "./pages/Posicoes";
import Rodizios from "./pages/Rodizios";
import Placar from "./pages/Placar";
import Sorteador from "./pages/Sorteador";

function App() {
  return (
    <Router>
      <Navbar />
      <main className="app-main">
        <TorneioProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/historia" element={<Historia />} />
            <Route path="/regras" element={<Regras />} />
            <Route path="/posicoes" element={<Posicoes />} />
            <Route path="/rodizios" element={<Rodizios />} />
            <Route path="/placar" element={<Placar />} />
            <Route path="/sorteador" element={<Sorteador />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </TorneioProvider>
      </main>
      <Footer />
    </Router>
  );
}

export default App;