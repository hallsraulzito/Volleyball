import { Link } from "react-router-dom";

const abas = [
  { nome: "Home", link: "/" },
  { nome: "História", link: "/historia" },
  { nome: "Regras", link: "/regras" },
  { nome: "Posições", link: "/posicoes" },
  { nome: "Rodízios", link: "/rodizios" },
  { nome: "Placar", link: "/placar" },
  { nome: "Sorteador", link: "/sorteador" },
];

function Navbar() {
  return (
    <nav className="navbar">
      <ul className="navbar-list">
        {abas.map((aba) => (
          <li key={aba.nome} className="navbar-item">
            <Link to={aba.link} className="navbar-link">
              {aba.nome}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;