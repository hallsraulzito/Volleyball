import { Link } from "react-router-dom";

interface TermoDicionario {
  termo: string;
  definicao: string;
}

const termosVolleyball: TermoDicionario[] = [
  {
    termo: "Largada",
    definicao:
      "Quando o atacante dá só um toque na bola para que ela passe para o outro lado em um ponto de conflito entre os defensores.",
  },
  {
    termo: "Chutada",
    definicao:
      "Quando o levantador faz uma bola mais acelerada, normalmente com os centrais.",
  },
  {
    termo: "Pipe",
    definicao:
      "Ataque vindo do fundo (geralmente do ponteiro na P6), saltando atrás da linha dos 3 metros.",
  },
  {
    termo: "Bola de segunda",
    definicao:
      "Quando o levantador ataca a bola logo no segundo toque, em vez de levantar para um atacante.",
  },
  {
    termo: "Check",
    definicao:
      "Acontece quando o jogador ataca a bola no primeiro toque, sem realizar um levantamento, surpreendendo a defesa adversária e tentando marcar o ponto diretamente.",
  },
  {
    termo: "Explorar o bloqueio",
    definicao:
      "Quando o atacante bate a bola de propósito no bloqueio para ela desviar e sair.",
  },
  {
    termo: "Jaca",
    definicao:
      "Acontece quando o jogador faz um levantamento muito ruim (fora de tempo, direção ou altura ideal), dificultando o ataque e atrapalhando a finalização da jogada.",
  },
  {
    termo: "Badá",
    definicao:
      "Gíria usada quando a bola do saque passa por baixo da rede e chega ao outro lado da quadra sem ultrapassá-la por cima.",
  },
];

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
        <div className="hero-acoes">
          <Link to="/sorteador" className="btn-primario">
            Ir para o Sorteador
          </Link>
        </div>
      </section>

      <section className="dicionario">
        <h2>Dicionário do Volleyball</h2>
        <dl className="dicionario-lista">
          {termosVolleyball.map((item) => (
            <div key={item.termo} className="dicionario-item">
              <dt>{item.termo}</dt>
              <dd>{item.definicao}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}

export default Home;
