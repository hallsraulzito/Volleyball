import { Link } from "react-router-dom";

const linksRapidos = [
  { nome: "Home", link: "/" },
  { nome: "História", link: "/historia" },
  { nome: "Regras", link: "/regras" },
  { nome: "Posições", link: "/posicoes" },
  { nome: "Rodízios", link: "/rodizios" },
  { nome: "Placar", link: "/placar" },
  { nome: "Sorteador", link: "/sorteador" },
];

function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>Navegação</h4>
          <ul className="footer-links">
            {linksRapidos.map((item) => (
              <li key={item.nome}>
                <Link to={item.link}>{item.nome}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contato</h4>
          <ul className="footer-contato">
            <li>
              <a
                href="https://instagram.com/halls.raulzito"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://github.com/hallsraulzito"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {anoAtual} Volleyball. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;