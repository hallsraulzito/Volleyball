import {
  ESTADO_INICIAL_PLACAR,
  useTorneio,
  type EstadoPlacar,
  type SnapshotPlacar,
} from "./TorneioContext";

const criarSnapshot = (
  pontos: [number, number],
  sets: [number, number],
  placarSets: Array<[number, number]>,
  setAtual: number,
  saque: 0 | 1,
): SnapshotPlacar => ({
  pontos: [...pontos] as [number, number],
  sets: [...sets] as [number, number],
  placarSets: placarSets.map(
    (par: [number, number]) => [...par] as [number, number],
  ),
  setAtual,
  saque,
});

function Placar() {
  const { placar, setPlacar } = useTorneio();
  const {
    nomes,
    pontos,
    sets,
    placarSets,
    setAtual,
    saque,
    historico,
    vencedorJogo,
  } = placar;

  const metaPontos = setAtual === 5 ? 15 : 25;

  const obterNomeTime = (indice: 0 | 1) =>
    nomes[indice].trim() || `Time ${indice + 1}`;

  const registrarPonto = (time: 0 | 1) => {
    if (vencedorJogo !== null) return;

    setPlacar((prev: EstadoPlacar): EstadoPlacar => {
      if (prev.vencedorJogo !== null) return prev;

      const metaAtual = prev.setAtual === 5 ? 15 : 25;
      const snapshot = criarSnapshot(
        prev.pontos,
        prev.sets,
        prev.placarSets,
        prev.setAtual,
        prev.saque,
      );

      const novosPontos: [number, number] = [...prev.pontos];
      novosPontos[time] += 1;

      const pTime = novosPontos[time];
      const pAdversario = novosPontos[time === 0 ? 1 : 0];
      const venceuSet = pTime >= metaAtual && pTime - pAdversario >= 2;

      if (venceuSet) {
        const novosSets: [number, number] = [...prev.sets];
        novosSets[time] += 1;
        const novosPlacarSets: Array<[number, number]> = [
          ...prev.placarSets,
          novosPontos,
        ];

        if (novosSets[time] === 3) {
          return {
            ...prev,
            pontos: novosPontos,
            sets: novosSets,
            placarSets: novosPlacarSets,
            vencedorJogo: time,
            historico: [...prev.historico, snapshot],
          };
        }

        return {
          ...prev,
          pontos: [0, 0],
          sets: novosSets,
          placarSets: novosPlacarSets,
          setAtual: prev.setAtual + 1,
          saque: time,
          historico: [...prev.historico, snapshot],
        };
      }

      return {
        ...prev,
        pontos: novosPontos,
        saque: time,
        historico: [...prev.historico, snapshot],
      };
    });
  };

  const desfazer = () => {
    setPlacar((prev: EstadoPlacar): EstadoPlacar => {
      if (prev.historico.length === 0) return prev;
      const ultimo = prev.historico[prev.historico.length - 1];
      return {
        ...prev,
        pontos: [...ultimo.pontos] as [number, number],
        sets: [...ultimo.sets] as [number, number],
        placarSets: ultimo.placarSets.map(
          (par: [number, number]) => [...par] as [number, number],
        ),
        setAtual: ultimo.setAtual,
        saque: ultimo.saque,
        vencedorJogo: null,
        historico: prev.historico.slice(0, -1),
      };
    });
  };

  const reiniciarPartida = () => {
    setPlacar((prev: EstadoPlacar): EstadoPlacar => ({
      ...ESTADO_INICIAL_PLACAR,
      nomes: [...prev.nomes] as [string, string],
      pontos: [...ESTADO_INICIAL_PLACAR.pontos] as [number, number],
      sets: [...ESTADO_INICIAL_PLACAR.sets] as [number, number],
      placarSets: [],
      historico: [],
    }));
  };

  const alterarNome = (indice: 0 | 1, novoNome: string) => {
    setPlacar((prev: EstadoPlacar): EstadoPlacar => {
      const copia: [string, string] = [...prev.nomes];
      copia[indice] = novoNome;
      return {
        ...prev,
        nomes: copia,
      };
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
          {placarSets.map((par: [number, number], idx: number) => (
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