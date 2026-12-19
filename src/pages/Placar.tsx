import { useState } from "react";

// Guarda uma "foto" do estado do placar em um momento anterior.
// Usamos isso para o botão "Desfazer" voltar pontos e sets com precisão.
interface SnapshotPlacar {
  pontos: [number, number];
  sets: [number, number];
  setAtual: number;
  saque: 0 | 1;
}

// Função auxiliar para clonar os arrays e evitar alterar estado antigo por referência.
const criarSnapshot = (
  pontos: [number, number],
  sets: [number, number],
  setAtual: number,
  saque: 0 | 1
): SnapshotPlacar => ({
  pontos: [...pontos] as [number, number],
  sets: [...sets] as [number, number],
  setAtual,
  saque,
});

function Placar() {
  // ===== 1. ESTADOS PRINCIPAIS DO PLACAR =====
  const [nomes, setNomes] = useState<[string, string]>(["Time A", "Time B"]);
  const [pontos, setPontos] = useState<[number, number]>([0, 0]); // Pontos no set atual
  const [sets, setSets] = useState<[number, number]>([0, 0]); // Sets vencidos por cada time
  const [setAtual, setSetAtual] = useState<number>(1); // 1 a 5
  const [saque, setSaque] = useState<0 | 1>(0); // 0 = Time A, 1 = Time B
  const [historico, setHistorico] = useState<SnapshotPlacar[]>([]); // Pilha de jogadas anteriores
  const [vencedorJogo, setVencedorJogo] = useState<number | null>(null); // null enquanto a partida rola

  // No 5º set (tie-break), o set vai a 15 pontos; nos anteriores, vai a 25.
  const metaPontos = setAtual === 5 ? 15 : 25;

  // ===== 2. LÓGICA DE PONTUAÇÃO E FECHAMENTO DE SET / JOGO =====
  const registrarPonto = (time: 0 | 1) => {
    if (vencedorJogo !== null) return;

    // Salva o estado atual antes de somar o ponto
    setHistorico((prev) => [
      ...prev,
      criarSnapshot(pontos, sets, setAtual, saque),
    ]);

    const novosPontos: [number, number] = [...pontos] as [number, number];
    novosPontos[time] += 1;

    const pTime = novosPontos[time];
    const pAdversario = novosPontos[time === 0 ? 1 : 0];

    // Regra oficial: atingir a meta (25 ou 15) com pelo menos 2 pontos de diferença
    const venceuSet = pTime >= metaPontos && pTime - pAdversario >= 2;

    if (venceuSet) {
      const novosSets: [number, number] = [...sets] as [number, number];
      novosSets[time] += 1;
      setSets(novosSets);

      // Melhor de 5 sets: quem chega a 3 sets vence a partida
      if (novosSets[time] === 3) {
        setPontos(novosPontos);
        setVencedorJogo(time);
        return;
      }

      // Se o set acabou mas o jogo continua: zera pontos e avança o set
      setPontos([0, 0]);
      setSetAtual((prev) => prev + 1);
      setSaque(time);
    } else {
      // Ponto normal: atualiza placar do set e quem marcou passa/mantém o saque
      setPontos(novosPontos);
      setSaque(time);
    }
  };

  // ===== 3. DESFAZER E REINICIAR =====
  const desfazer = () => {
    if (historico.length === 0) return;

    const ultimo = historico[historico.length - 1];
    setPontos(ultimo.pontos);
    setSets(ultimo.sets);
    setSetAtual(ultimo.setAtual);
    setSaque(ultimo.saque);
    setVencedorJogo(null);
    setHistorico((prev) => prev.slice(0, -1));
  };

  const reiniciarPartida = () => {
    setPontos([0, 0]);
    setSets([0, 0]);
    setSetAtual(1);
    setSaque(0);
    setHistorico([]);
    setVencedorJogo(null);
  };

  // Atualiza o nome editável de cada equipe sem perder o restante do estado
  const alterarNome = (indice: 0 | 1, novoNome: string) => {
    setNomes((prev) => {
      const copia: [string, string] = [...prev];
      copia[indice] = novoNome;
      return copia;
    });
  };

  // ===== 4. INTERFACE (JSX) =====
  return (
    <div className="placar-page">
      <h1>Placar de Volleyball</h1>

      {/* Status geral do set ou aviso de vitória */}
      <p className="placar-subtitulo">
        {vencedorJogo !== null
          ? `Fim de jogo! Vitória de ${nomes[vencedorJogo] || `Time ${vencedorJogo + 1}`}.`
          : `${setAtual}º Set · Meta de ${metaPontos} pontos (diferença mínima de 2)`}
      </p>

      {/* Cards dos dois times */}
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

      {/* Controles globais da partida */}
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
    </div>
  );
}

export default Placar;