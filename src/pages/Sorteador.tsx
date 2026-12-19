import { useState } from "react";

type PosicaoJogador =
  | "Levantador"
  | "Ponteiro"
  | "Central"
  | "Líbero"
  | "Oposto";

type ModoTorneio = "liga" | "grupos-mata-mata" | "mata-mata";

interface Jogador {
  id: number;
  nome: string;
  posicao: PosicaoJogador | "";
  numero: number;
}

interface Time {
  id: number;
  nome: string;
  jogadores: Jogador[];
}

interface Partida {
  id: number;
  timeA: string;
  timeB: string;
  modo: ModoTorneio;
}

const LIMITE_JOGADORES = 14;

const posicoes: { titulo: PosicaoJogador }[] = [
  { titulo: "Levantador" },
  { titulo: "Ponteiro" },
  { titulo: "Central" },
  { titulo: "Líbero" },
  { titulo: "Oposto" },
];

function Sorteador() {
  const [times, setTimes] = useState<Time[]>([]);
  const [modoTorneio, setModoTorneio] = useState<ModoTorneio>("liga");
  const [partidas, setPartidas] = useState<Partida[]>([]);
  const [nomeJogador, setNomeJogador] = useState("");
  const [posicaoJogador, setPosicaoJogador] = useState<PosicaoJogador | "">("");
  const [numeroJogador, setNumeroJogador] = useState<number | "">("");
  const [nomeTime, setNomeTime] = useState("");
  const [timeJogador, setTimeJogador] = useState<number | "">("");

  const timeSelecionado = times.find((t) => t.id === timeJogador);
  const vagasRestantes = timeSelecionado
    ? Math.max(0, LIMITE_JOGADORES - timeSelecionado.jogadores.length)
    : LIMITE_JOGADORES;

  function handleAdicionarTime() {
    if (!nomeTime.trim()) {
      alert("Por favor, insira o nome do time.");
      return;
    }

    const novoTime: Time = {
      id: Date.now(),
      nome: nomeTime.trim(),
      jogadores: [],
    };

    setTimes((prev) => [...prev, novoTime]);
    setNomeTime("");
  }

  function handleAdicionarJogador() {
    if (timeJogador === "" || !timeSelecionado) {
      alert("Por favor, selecione o time do jogador.");
      return;
    }

    if (timeSelecionado.jogadores.length >= LIMITE_JOGADORES) {
      alert("Limite de jogadores atingido neste time!");
      return;
    }

    if (!nomeJogador.trim() || !posicaoJogador) {
      alert("Por favor, insira o nome do jogador e selecione a posição.");
      return;
    }

    const numeroFinal = typeof numeroJogador === "number" ? numeroJogador : 0;

    if (numeroFinal <= 0) {
      alert("Por favor, informe um número de camisa maior que zero.");
      return;
    }

    const numeroEmUso = timeSelecionado.jogadores.some(
      (jogador) => jogador.numero === numeroFinal
    );

    if (numeroEmUso) {
      alert(
        `O número ${numeroFinal} já está sendo usado no time ${timeSelecionado.nome}.`
      );
      return;
    }

    const novoJogador: Jogador = {
      id: Date.now(),
      nome: nomeJogador.trim(),
      posicao: posicaoJogador,
      numero: numeroFinal,
    };

    setTimes((prev) =>
      prev.map((time) =>
        time.id === timeJogador
          ? { ...time, jogadores: [...time.jogadores, novoJogador] }
          : time
      )
    );

    setNomeJogador("");
    setPosicaoJogador("");
    setNumeroJogador("");
  }

  const novaPartida: Partida = {
    id: Date.now(),
    timeA: "Time A",
    timeB: "Time B",
    modo: modoTorneio,
  };

  return (
    <div className="sorteador-page">
      <h1>Sorteador</h1>

      <fieldset className="sorteador-fieldset">
        <div className="form-row">
          <input
            className="input-time"
            type="text"
            placeholder="Nome do time"
            value={nomeTime}
            onChange={(e) => setNomeTime(e.target.value)}
          />
          <button
            type="button"
            className="btn-primario"
            onClick={handleAdicionarTime}
          >
            Adicionar time
          </button>
        </div>

        <p className="vagas-info">
          Limite de jogadores por time: {LIMITE_JOGADORES} (6 em quadra e 8 no
          banco, incluindo o líbero) — Vagas restantes no time selecionado:{" "}
          {vagasRestantes}
        </p>

        <div className="form-row">
          <input
            className="input-jogador"
            type="text"
            placeholder="Nome do jogador"
            value={nomeJogador}
            onChange={(e) => setNomeJogador(e.target.value)}
          />
          <input
            className="input-numero"
            type="number"
            min={1}
            placeholder="Número"
            value={numeroJogador}
            onChange={(e) =>
              setNumeroJogador(
                e.target.value === "" ? "" : Number(e.target.value)
              )
            }
          />
          <select
            className="select-posicao"
            value={posicaoJogador}
            onChange={(e) =>
              setPosicaoJogador(e.target.value as PosicaoJogador | "")
            }
          >
            <option value="">Selecione a posição</option>
            {posicoes.map((posicao) => (
              <option key={posicao.titulo} value={posicao.titulo}>
                {posicao.titulo}
              </option>
            ))}
          </select>
          <select
            className="select-time"
            value={timeJogador}
            onChange={(e) =>
              setTimeJogador(e.target.value === "" ? "" : Number(e.target.value))
            }
          >
            <option value="">Informe o time do jogador</option>
            {times.map((time) => (
              <option key={time.id} value={time.id}>
                {time.nome}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn-primario"
            onClick={handleAdicionarJogador}
          >
            Adicionar jogador
          </button>
        </div>
      </fieldset>

      <div className="times-lista">
        {times.map((time) => (
          <section key={time.id} className="time-card">
            <h2 className="time-titulo">{time.nome}</h2>
            <table className="tabela-time">
              <thead>
                <tr>
                  <th>Nome do jogador</th>
                  <th>Posição</th>
                  <th>Número</th>
                </tr>
              </thead>
              <tbody>
                {time.jogadores.map((jogador) => (
                  <tr key={jogador.id}>
                    <td>{jogador.nome}</td>
                    <td>{jogador.posicao}</td>
                    <td>{jogador.numero}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </div>

      {/* escolha do formato do torneio */}
      <select
        value={modoTorneio}
        onChange={(e) => setModoTorneio(e.target.value as ModoTorneio)}
      >
        <option value="liga">Liga</option>
        <option value="grupos-mata-mata">Grupos + Mata-mata</option>
        <option value="mata-mata">Só Mata-mata</option>
      </select>

      {/* sorteio das partidas */}
      <button type="button" onClick={() => setPartidas([novaPartida])}>
        Sortear
      </button>
    </div>
  );
}

export default Sorteador;