import { NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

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
    <nav className="navbar" aria-label="Navegação principal">
      <div className="navbar-inner">
        <ul className="navbar-list">
          {abas.map((aba) => (
            <li key={aba.link} className="navbar-item">
              <NavLink
                to={aba.link}
                end={aba.link === "/"}
                className={({ isActive }) =>
                  isActive ? "navbar-link ativo" : "navbar-link"
                }
              >
                {aba.nome}
              </NavLink>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </div>
    </nav>
  );
}

export default Navbar;
