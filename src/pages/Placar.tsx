import { useState } from "react";

interface SnapshotPlacar {
  pontos: [number, number];
  sets: [number, number];
  placarSets: Array<[number, number]>;
  setAtual: number;
  saque: 0 | 1;
}

const criarSnapshot = (
  pontos: [number, number],
  sets: [number, number],
  placarSets: Array<[number, number]>,
  setAtual: number,
  saque: 0 | 1,
): SnapshotPlacar => ({
  pontos: [...pontos] as [number, number],
  sets: [...sets] as [number, number],
  placarSets: placarSets.map((par) => [...par] as [number, number]),
  setAtual,
  saque,
});

function Placar() {
  const [nomes, setNomes] = useState<[string, string]>(["Time A", "Time B"]);
  const [pontos, setPontos] = useState<[number, number]>([0, 0]);
  const [sets, setSets] = useState<[number, number]>([0, 0]);
  const [placarSets, setPlacarSets] = useState<Array<[number, number]>>([]);
  const [setAtual, setSetAtual] = useState<number>(1);
  const [saque, setSaque] = useState<0 | 1>(0);
  const [historico, setHistorico] = useState<SnapshotPlacar[]>([]);
  const [vencedorJogo, setVencedorJogo] = useState<number | null>(null);

  const metaPontos = setAtual === 5 ? 15 : 25;

  const obterNomeTime = (indice: 0 | 1) =>
    nomes[indice].trim() || `Time ${indice + 1}`;

  const registrarPonto = (time: 0 | 1) => {
    if (vencedorJogo !== null) return;

    setHistorico((prev) => [
      ...prev,
      criarSnapshot(pontos, sets, placarSets, setAtual, saque),
    ]);

    const novosPontos: [number, number] = [...pontos];
    novosPontos[time] += 1;

    const pTime = novosPontos[time];
    const pAdversario = novosPontos[time === 0 ? 1 : 0];
    const venceuSet = pTime >= metaPontos && pTime - pAdversario >= 2;

    if (venceuSet) {
      const novosSets: [number, number] = [...sets];
      novosSets[time] += 1;
      const novosPlacarSets = [...placarSets, novosPontos];

      setSets(novosSets);
      setPlacarSets(novosPlacarSets);

      if (novosSets[time] === 3) {
        setPontos(novosPontos);
        setVencedorJogo(time);
        return;
      }

      setPontos([0, 0]);
      setSetAtual((prev) => prev + 1);
      setSaque(time);
    } else {
      setPontos(novosPontos);
      setSaque(time);
    }
  };

  const desfazer = () => {
    if (historico.length === 0) return;

    const ultimo = historico[historico.length - 1];
    setPontos(ultimo.pontos);
    setSets(ultimo.sets);
    setPlacarSets(ultimo.placarSets);
    setSetAtual(ultimo.setAtual);
    setSaque(ultimo.saque);
    setVencedorJogo(null);
    setHistorico((prev) => prev.slice(0, -1));
  };

  const reiniciarPartida = () => {
    setPontos([0, 0]);
    setSets([0, 0]);
    setPlacarSets([]);
    setSetAtual(1);
    setSaque(0);
    setHistorico([]);
    setVencedorJogo(null);
  };

  const alterarNome = (indice: 0 | 1, novoNome: string) => {
    setNomes((prev) => {
      const copia: [string, string] = [...prev];
      copia[indice] = novoNome;
      return copia;
    });
  };

  return (
    <section className="placar-page">
      <h1>Placar de Volleyball</h1>

      <p className="placar-subtitulo">
        {vencedorJogo !== null
          ? `Fim de jogo! Vitória de ${obterNomeTime(vencedorJogo as 0 | 1)}.`
          : `${setAtual}º Set · Meta de ${metaPontos} pontos (diferença mínima de 2)`}
      </p>

      {placarSets.length > 0 && (
        <div className="placar-historico-sets">
          {placarSets.map((par, idx) => (
            <span key={idx} className="set-badge">
              Set {idx + 1}: {par[0]} × {par[1]}
            </span>
          ))}
        </div>
      )}

      <div className="placar-grid">
        {([0, 1] as const).map((time) => {
          const comSaque = saque === time && vencedorJogo === null;
          return (
            <section
              key={time}
              className={`placar-time ${comSaque ? "com-saque" : ""}`}
            >
              <div className="placar-topo-time">
                <input
                  type="text"
                  className="placar-nome-input"
                  value={nomes[time]}
                  onChange={(e) => alterarNome(time, e.target.value)}
                  aria-label={`Nome do ${time === 0 ? "primeiro" : "segundo"} time`}
                />
                {comSaque && <span className="placar-saque-tag">Saque</span>}
              </div>

              <div className="placar-sets">
                Sets: <strong>{sets[time]}</strong>
              </div>

              <div className="placar-pontos">{pontos[time]}</div>

              <button
                type="button"
                className="placar-btn-ponto"
                onClick={() => registrarPonto(time)}
                disabled={vencedorJogo !== null}
              >
                +1 Ponto
              </button>
            </section>
          );
        })}
      </div>

      <div className="placar-acoes">
        <button
          type="button"
          onClick={desfazer}
          disabled={historico.length === 0}
        >
          Desfazer último ponto
        </button>
        <button type="button" onClick={reiniciarPartida}>
          Reiniciar partida
        </button>
      </div>
    </section>
  );
}

export default Placar;
