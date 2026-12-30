import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.tsx";
import Footer from "./components/Footer.tsx";
import Home from "./pages/Home.tsx";
import Historia from "./pages/Historia.tsx";
import Regras from "./pages/Regras.tsx";
import Posicoes from "./pages/Posicoes.tsx";
import Rodizios from "./pages/Rodizios.tsx";
import Placar from "./pages/Placar.tsx";
import Sorteador from "./pages/Sorteador.tsx";

function App() {
  return (
    <Router>
      <Navbar />
      <main className="app-main">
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
      </main>
      <Footer />
    </Router>
  );
}

export default App;
