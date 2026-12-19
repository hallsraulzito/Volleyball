import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero">
        <h1>Bem-vindo ao nosso site</h1>
        <p>
          Neste site, apresentamos informações sobre o volleyball, além de
          permitir que os usuários montem campeonatos e acompanhem os
          resultados. Também disponibilizamos uma ferramenta de sorteio para
          criar jogos de forma aleatória, além de um placar interativo.
        </p>
      </section>

      <section className="dicionario">
        <h2>Dicionário do Volleyball</h2>
        <ul>
          <li>
            <p>
              <strong>Largada:</strong> é quando o atacante dá só um toque na
              bola para que ela passe pro outro lado num ponto de conflito entre
              os defensores.
            </p>
          </li>
          <li>
            <p>
              <strong>Chutada:</strong> é quando o levantador faz uma bola mais
              acelerada, normalmente com os centrais.
            </p>
          </li>
          <li>
            <p>
              <strong>Pipe:</strong> ataque vindo do fundo (geralmente do
              ponteiro na P6), saltando atrás da linha dos 3 metros.
            </p>
          </li>
          <li>
            <p>
              <strong>Bola de segunda:</strong> quando o levantador ataca a bola
              logo no segundo toque, em vez de levantar para um atacante.
            </p>
          </li>
          <li>
            <p>
              <strong>Check:</strong> acontece quando o jogador ataca a bola no
              primeiro toque, sem realizar um levantamento, surpreendendo a
              defesa adversária e tentando marcar o ponto diretamente.
            </p>
          </li>
          <li>
            <p>
              <strong>Explorar o bloqueio:</strong> quando o atacante bate a
              bola de propósito no bloqueio para ela desviar e sair.
            </p>
          </li>
          <li>
            <p>
              <strong>Jaca:</strong> .
            </p>
          </li>
          <li>
            <p>
              <strong>Badá:</strong> acontece quando a bola do saque passa por
              baixo da rede e chega ao outro lado da quadra, sem ultrapassá-la
              por cima.
            </p>
          </li>
        </ul>
      </section>
    </>
  );
}

export default Home;
