import { useState } from "react";

interface CategoriaRodizio {
  titulo: string;
  explicacao: string;
  indicadoPara: string;
  posicoesIniciais: string[];
  regras: string[];
}

const categoriasRodizios: CategoriaRodizio[] = [
  {
    titulo: "6x0",
    explicacao:
      "O rodízio 6x0 é uma formação básica onde os 6 jogadores em quadra fazem todas as funções: podem sacar, defender, atacar, bloquear e levantar.",
    indicadoPara: "Jogadores iniciantes.",
    posicoesIniciais: ["P1", "P2", "P3", "P4", "P5", "P6"],
    regras: [
      "Todos os jogadores podem atacar, defender e sacar.",
      "Não há posições fixas, permitindo maior liberdade de movimentação.",
    ],
  },
  {
    titulo: "5x1 falso",
    explicacao:
      "O rodízio 5x1 falso segue a ideia do 6x0, mas com função fixa de levantador: quando está na rede, levanta normalmente; quando está no fundo, infiltra para levantar.",
    indicadoPara: "Jogadores iniciantes e intermediários.",
    posicoesIniciais: ["Levantador", "P2", "P3", "P4", "P5", "P6"],
    regras: [
      "Cinco jogadores atacam e um é o levantador.",
      "O levantador coordena as jogadas e distribui a bola.",
      "Líbero opcional.",
    ],
  },
  {
    titulo: "4x2",
    explicacao:
      "O rodízio 4x2 tem quatro atacantes e dois levantadores que ficam cruzados na quadra, garantindo sempre um levantador na rede e outro no fundo.",
    indicadoPara: "Jogadores intermediários e avançados.",
    posicoesIniciais: ["Levantador", "P2", "P3", "Levantador", "P5", "P6"],
    regras: [
      "Quatro jogadores atacam e dois são levantadores.",
      "Os levantadores coordenam as jogadas e distribuem a bola.",
      "Líbero opcional.",
    ],
  },
  {
    titulo: "5x1",
    explicacao:
      "O rodízio 5x1 é uma formação mais especializada, com funções bem definidas entre levantador, ponteiros, centrais, oposto e líbero.",
    indicadoPara: "Jogadores avançados.",
    posicoesIniciais: [
      "Levantador",
      "Ponteiro",
      "Central",
      "Oposto",
      "Ponteiro",
      "Central",
    ],
    regras: [
      "Quatro atacantes, um levantador e um líbero em quadra.",
      "É comum o líbero entrar no lugar do central no fundo para reforçar a defesa.",
    ],
  },
];

// P4, P3, P2 (rede) | P5, P6, P1 (fundo)
const ORDEM_QUADRA = [3, 2, 1, 4, 5, 0];

function Rodizios() {
  const [indiceSelecionado, setIndiceSelecionado] = useState(0);
  const [posicoesAtuais, setPosicoesAtuais] = useState<string[]>(
    categoriasRodizios[0].posicoesIniciais,
  );

  const rodizioSelecionado = categoriasRodizios[indiceSelecionado];

  const alternarRodizio = (indice: number) => {
    setIndiceSelecionado(indice);
    setPosicoesAtuais([...categoriasRodizios[indice].posicoesIniciais]);
  };

  const girarRodizio = () => {
    setPosicoesAtuais((prev) => {
      if (prev.length === 0) return prev;
      const [primeiro, ...resto] = prev;
      return [...resto, primeiro];
    });
  };

  const resetarRodizio = () => {
    setPosicoesAtuais([...rodizioSelecionado.posicoesIniciais]);
  };

  return (
    <main className="rodizios-page">
      <h1>Rodízios</h1>
      <p>
        Os rodízios são formações táticas utilizadas no voleibol para organizar
        a equipe em quadra. Escolha um sistema abaixo para ver como funciona e
        simular o giro das posições.
      </p>

      <div className="rodizios-botoes">
        {categoriasRodizios.map((rodizio, index) => (
          <button
            key={rodizio.titulo}
            type="button"
            aria-pressed={index === indiceSelecionado}
            onClick={() => alternarRodizio(index)}
            className={index === indiceSelecionado ? "ativo" : ""}
          >
            {rodizio.titulo}
          </button>
        ))}
      </div>

      <section className="rodizio-detalhes">
        <h2>{rodizioSelecionado.titulo}</h2>
        <p>{rodizioSelecionado.explicacao}</p>
        <p>
          <strong>Indicado para:</strong> {rodizioSelecionado.indicadoPara}
        </p>

        <div className="quadra-simulador">
          <h3>Posições em quadra</h3>
          <div className="quadra-grid">
            {ORDEM_QUADRA.map((indicePosicao) => {
              const ehFundo = indicePosicao === 4 || indicePosicao === 5;
              const jogadorAtual = posicoesAtuais[indicePosicao];
              const nomeExibido =
                rodizioSelecionado.titulo === "5x1" &&
                ehFundo &&
                jogadorAtual === "Central"
                  ? "Líbero (no lugar do Central)"
                  : jogadorAtual;

              return (
                <div key={indicePosicao} className="posicao-card">
                  <span>
                    P{indicePosicao + 1}
                    {indicePosicao === 0 ? " (Saque)" : ""}
                  </span>
                  <strong>{nomeExibido}</strong>
                </div>
              );
            })}
          </div>

          <div className="quadra-acoes">
            <button type="button" onClick={girarRodizio}>
              Girar Rodízio
            </button>
            <button type="button" onClick={resetarRodizio}>
              Resetar Posições
            </button>
          </div>
        </div>

        <h3>Regras e observações</h3>
        <ul>
          {rodizioSelecionado.regras.map((regra) => (
            <li key={regra}>{regra}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default Rodizios;
