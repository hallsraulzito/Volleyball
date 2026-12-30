import { useState, type ChangeEvent } from "react";
import {
  useTorneio,
  type EstadoSorteador,
  type Jogador,
  type ModoTorneio,
  type Partida,
  type PosicaoJogador,
  type Time,
} from "./TorneioContext";

interface LinhaClassificacao {
  time: string;
  jogos: number;
  vitorias: number;
  derrotas: number;
  pontos: number;
  pro: number;
  contra: number;
  saldo: number;
}

interface ResultadoEliminatoria {
  partidasFase: Partida[];
  proximoContador: number;
  equipeComFolga: string | null;
}

const LIMITE_JOGADORES = 14;
const MAXIMO_TIMES_POR_GRUPO = 4;
const PONTOS_VITORIA_NORMAL = 3;
const PONTOS_VITORIA_TIEBREAK = 2;
const PONTOS_DERROTA_TIEBREAK = 1;
const QUANTIDADE_CLASSIFICADOS_POR_GRUPO = 2;

const POSICOES: PosicaoJogador[] = [
  "Levantador",
  "Ponteiro",
  "Central",
  "Líbero",
  "Oposto",
];

const MINIMO_TIMES: Record<ModoTorneio, number> = {
  liga: 3,
  "grupos-mata-mata": 8,
  "mata-mata": 4,
};

const MINIMO_JOGADORES_POR_TIME: Record<ModoTorneio, number> = {
  liga: 6,
  "grupos-mata-mata": 6,
  "mata-mata": 6,
};

function ehJogoTieBreak(jogo: Partida): boolean {
  if (typeof jogo.tieBreak === "boolean") {
    return jogo.tieBreak;
  }
  if (typeof jogo.placarA !== "number" || typeof jogo.placarB !== "number") {
    return false;
  }
  const diferenca = Math.abs(jogo.placarA - jogo.placarB);
  const maiorPlacar = Math.max(jogo.placarA, jogo.placarB);
  return maiorPlacar >= 15 && diferenca <= 2;
}

function obterVencedor(partida: Partida): string | null {
  if (
    typeof partida.placarA !== "number" ||
    typeof partida.placarB !== "number" ||
    partida.placarA === partida.placarB
  ) {
    return null;
  }
  return partida.placarA > partida.placarB ? partida.timeA : partida.timeB;
}

function compararConfrontoDireto(
  timeA: string,
  timeB: string,
  jogos: Partida[],
): number {
  let vitoriasA = 0;
  let vitoriasB = 0;
  let pontosA = 0;
  let pontosB = 0;
  let saldoA = 0;
  let saldoB = 0;
  let proA = 0;
  let proB = 0;

  for (const jogo of jogos) {
    if (typeof jogo.placarA !== "number" || typeof jogo.placarB !== "number") {
      continue;
    }
    if (jogo.placarA === jogo.placarB) {
      continue;
    }

    const ehConfrontoEntreEles =
      (jogo.timeA === timeA && jogo.timeB === timeB) ||
      (jogo.timeA === timeB && jogo.timeB === timeA);

    if (!ehConfrontoEntreEles) continue;

    const tieBreak = ehJogoTieBreak(jogo);
    const ptsVencedor = tieBreak
      ? PONTOS_VITORIA_TIEBREAK
      : PONTOS_VITORIA_NORMAL;
    const ptsPerdedor = tieBreak ? PONTOS_DERROTA_TIEBREAK : 0;

    if (jogo.timeA === timeA && jogo.timeB === timeB) {
      proA += jogo.placarA;
      proB += jogo.placarB;
      saldoA += jogo.placarA - jogo.placarB;
      saldoB += jogo.placarB - jogo.placarA;

      if (jogo.placarA > jogo.placarB) {
        vitoriasA += 1;
        pontosA += ptsVencedor;
        pontosB += ptsPerdedor;
      } else {
        vitoriasB += 1;
        pontosB += ptsVencedor;
        pontosA += ptsPerdedor;
      }
    } else {
      proA += jogo.placarB;
      proB += jogo.placarA;
      saldoA += jogo.placarB - jogo.placarA;
      saldoB += jogo.placarA - jogo.placarB;

      if (jogo.placarB > jogo.placarA) {
        vitoriasA += 1;
        pontosA += ptsVencedor;
        pontosB += ptsPerdedor;
      } else {
        vitoriasB += 1;
        pontosB += ptsVencedor;
        pontosA += ptsPerdedor;
      }
    }
  }

  if (vitoriasB !== vitoriasA) return vitoriasB - vitoriasA;
  if (pontosB !== pontosA) return pontosB - pontosA;
  if (saldoB !== saldoA) return saldoB - saldoA;
  if (proB !== proA) return proB - proA;
  return timeA.localeCompare(timeB);
}

function calcularClassificacao(
  nomesTimes: string[],
  jogos: Partida[],
): LinhaClassificacao[] {
  const mapa = new Map<string, LinhaClassificacao>();

  for (const nome of nomesTimes) {
    mapa.set(nome, {
      time: nome,
      jogos: 0,
      vitorias: 0,
      derrotas: 0,
      pontos: 0,
      pro: 0,
      contra: 0,
      saldo: 0,
    });
  }

  for (const jogo of jogos) {
    if (typeof jogo.placarA !== "number" || typeof jogo.placarB !== "number") {
      continue;
    }
    if (jogo.placarA === jogo.placarB) {
      continue;
    }

    const rowA = mapa.get(jogo.timeA);
    const rowB = mapa.get(jogo.timeB);
    if (!rowA || !rowB) continue;

    rowA.jogos += 1;
    rowB.jogos += 1;

    rowA.pro += jogo.placarA;
    rowA.contra += jogo.placarB;
    rowA.saldo = rowA.pro - rowA.contra;

    rowB.pro += jogo.placarB;
    rowB.contra += jogo.placarA;
    rowB.saldo = rowB.pro - rowB.contra;

    const tieBreak = ehJogoTieBreak(jogo);
    const ptsVencedor = tieBreak
      ? PONTOS_VITORIA_TIEBREAK
      : PONTOS_VITORIA_NORMAL;
    const ptsPerdedor = tieBreak ? PONTOS_DERROTA_TIEBREAK : 0;

    if (jogo.placarA > jogo.placarB) {
      rowA.vitorias += 1;
      rowA.pontos += ptsVencedor;
      rowB.derrotas += 1;
      rowB.pontos += ptsPerdedor;
    } else {
      rowB.vitorias += 1;
      rowB.pontos += ptsVencedor;
      rowA.derrotas += 1;
      rowA.pontos += ptsPerdedor;
    }
  }

  return Array.from(mapa.values()).sort(
    (a: LinhaClassificacao, b: LinhaClassificacao) => {
      if (b.pontos !== a.pontos) return b.pontos - a.pontos;
      if (b.vitorias !== a.vitorias) return b.vitorias - a.vitorias;
      if (b.saldo !== a.saldo) return b.saldo - a.saldo;
      if (b.pro !== a.pro) return b.pro - a.pro;
      return compararConfrontoDireto(a.time, b.time, jogos);
    },
  );
}

function formatarTituloFase(fase: string): string {
  if (fase === "final") return "Final";
  const match = /^fase(\d+)$/.exec(fase);
  if (match) return `Fase ${match[1]}`;
  return fase;
}

function ordenarFases(fases: string[]): string[] {
  return [...fases].sort((a: string, b: string) => {
    if (a === "final") return 1;
    if (b === "final") return -1;
    const numA = Number(a.replace("fase", ""));
    const numB = Number(b.replace("fase", ""));
    if (!Number.isNaN(numA) && !Number.isNaN(numB)) return numA - numB;
    return a.localeCompare(b);
  });
}

function obterNumeroProximaFase(partidasAtuais: Partida[]): number {
  const fasesNumericas = partidasAtuais
    .map((p: Partida) => p.fase)
    .filter((f: string | undefined): f is string =>
      Boolean(f && f.startsWith("fase")),
    )
    .map((f: string) => Number(f.replace("fase", "")))
    .filter((n: number) => !Number.isNaN(n));

  return fasesNumericas.length === 0 ? 1 : Math.max(...fasesNumericas) + 1;
}

function obterClassificadosGrupo(
  linhas: LinhaClassificacao[],
  quantidade = QUANTIDADE_CLASSIFICADOS_POR_GRUPO,
): string[] {
  return linhas
    .slice(0, quantidade)
    .map((linha: LinhaClassificacao) => linha.time);
}

function montarCruzamentoGrupos(
  topGrupoA: string[],
  topGrupoB: string[],
): string[] {
  const confrontosOrdenados: string[] = [];

  if (topGrupoA[0] && topGrupoB[1]) {
    confrontosOrdenados.push(topGrupoA[0], topGrupoB[1]);
  }

  if (topGrupoB[0] && topGrupoA[1]) {
    confrontosOrdenados.push(topGrupoB[0], topGrupoA[1]);
  }

  for (const time of [...topGrupoA, ...topGrupoB]) {
    if (!confrontosOrdenados.includes(time)) {
      confrontosOrdenados.push(time);
    }
  }

  return confrontosOrdenados;
}

function gerarConfrontosTodosContraTodos(
  nomesTimes: string[],
  modo: ModoTorneio,
  baseId: number,
  contadorInicial: number,
  grupo?: "A" | "B",
  fase?: string,
): { partidas: Partida[]; proximoContador: number } {
  const criadas: Partida[] = [];
  let contador = contadorInicial;

  for (let i = 0; i < nomesTimes.length; i++) {
    for (let j = i + 1; j < nomesTimes.length; j++) {
      criadas.push({
        id: baseId + contador++,
        timeA: nomesTimes[i],
        timeB: nomesTimes[j],
        modo,
        ...(grupo ? { grupo } : {}),
        ...(fase ? { fase } : {}),
        placarA: "",
        placarB: "",
        finalizada: false,
      });
    }
  }

  return { partidas: criadas, proximoContador: contador };
}

function gerarConfrontosEliminatorios(
  participantes: string[],
  nomeFase: string,
  modo: ModoTorneio,
  baseId: number,
  contadorInicial: number,
): ResultadoEliminatoria {
  let listaConfrontos = [...participantes];
  let equipeComFolga: string | null = null;

  if (participantes.length % 2 !== 0) {
    const timeFolga = Math.floor(Math.random() * participantes.length);
    equipeComFolga = participantes[timeFolga];
    listaConfrontos = participantes.filter((_, idx) => idx !== timeFolga);
  }

  const partidasFase: Partida[] = [];
  let contador = contadorInicial;

  for (let i = 0; i + 1 < listaConfrontos.length; i += 2) {
    partidasFase.push({
      id: baseId + contador++,
      timeA: listaConfrontos[i],
      timeB: listaConfrontos[i + 1],
      modo,
      fase: nomeFase,
      placarA: "",
      placarB: "",
      finalizada: false,
    });
  }

  return { partidasFase, proximoContador: contador, equipeComFolga };
}

function Sorteador() {
  const { sorteador, setSorteador } = useTorneio();
  const { times, modoTorneio, partidas, aviso } = sorteador;

  const [nomeJogador, setNomeJogador] = useState("");
  const [posicaoJogador, setPosicaoJogador] = useState<PosicaoJogador | "">("");
  const [numeroJogador, setNumeroJogador] = useState<number | "">("");
  const [nomeTime, setNomeTime] = useState("");
  const [timeJogador, setTimeJogador] = useState<number | "">("");
  const [folgasPorFase, setFolgasPorFase] = useState<Record<string, string>>(
    {},
  );

  const [editandoTimeId, setEditandoTimeId] = useState<number | null>(null);
  const [novoNomeTimeEditado, setNovoNomeTimeEditado] = useState("");

  const [editandoJogadorChave, setEditandoJogadorChave] = useState<{
    timeId: number;
    jogadorId: number;
  } | null>(null);
  const [nomeJogadorEditado, setNomeJogadorEditado] = useState("");
  const [posicaoJogadorEditada, setPosicaoJogadorEditada] = useState<
    PosicaoJogador | ""
  >("");
  const [numeroJogadorEditado, setNumeroJogadorEditado] = useState<number | "">(
    "",
  );
  const [timeDestinoEdicaoId, setTimeDestinoEdicaoId] = useState<number | "">(
    "",
  );

  const setAviso = (novoAviso: string | null) => {
    setSorteador(
      (prev: EstadoSorteador): EstadoSorteador => ({
        ...prev,
        aviso: novoAviso,
      }),
    );
  };

  const setModoTorneio = (novoModo: ModoTorneio) => {
    setSorteador(
      (prev: EstadoSorteador): EstadoSorteador => ({
        ...prev,
        modoTorneio: novoModo,
      }),
    );
  };

  const setPartidas = (
    atualizador: Partida[] | ((prev: Partida[]) => Partida[]),
  ) => {
    setSorteador(
      (prev: EstadoSorteador): EstadoSorteador => ({
        ...prev,
        partidas:
          typeof atualizador === "function"
            ? atualizador(prev.partidas)
            : atualizador,
      }),
    );
  };

  function registrarFolgaDaFase(nomeFase: string, equipe: string | null) {
    setFolgasPorFase((prev) => {
      const atualizado = { ...prev };
      if (equipe) {
        atualizado[nomeFase] = equipe;
      } else {
        delete atualizado[nomeFase];
      }
      return atualizado;
    });
  }

  const timeSelecionado = times.find((t: Time) => t.id === timeJogador);
  const vagasRestantes = timeSelecionado
    ? Math.max(0, LIMITE_JOGADORES - timeSelecionado.jogadores.length)
    : LIMITE_JOGADORES;

  const partidasGrupos = partidas.filter((p: Partida) => p.fase === "grupos");
  const partidasLiga = partidas.filter((p: Partida) => p.modo === "liga");
  const partidasEliminatorias = partidas.filter((p: Partida) =>
    Boolean(p.fase && p.fase !== "grupos"),
  );

  const fasesEliminatoriasOrdenadas = ordenarFases(
    Array.from(
      new Set(
        partidasEliminatorias
          .map((p: Partida) => p.fase)
          .filter((f: string | undefined): f is string => Boolean(f)),
      ),
    ),
  );

  const partidaFinal = partidas.find((p: Partida) => p.fase === "final");

  const partidasGrupoA = partidas.filter(
    (p: Partida) => p.modo === "grupos-mata-mata" && p.grupo === "A",
  );
  const partidasGrupoB = partidas.filter(
    (p: Partida) => p.modo === "grupos-mata-mata" && p.grupo === "B",
  );

  const timesGrupoA = Array.from(
    new Set(partidasGrupoA.flatMap((j: Partida) => [j.timeA, j.timeB])),
  );
  const timesGrupoB = Array.from(
    new Set(partidasGrupoB.flatMap((j: Partida) => [j.timeA, j.timeB])),
  );

  const classificacaoGrupoA = calcularClassificacao(
    timesGrupoA,
    partidasGrupoA,
  );
  const classificacaoGrupoB = calcularClassificacao(
    timesGrupoB,
    partidasGrupoB,
  );

  const timesLiga = Array.from(
    new Set(partidasLiga.flatMap((j: Partida) => [j.timeA, j.timeB])),
  );
  const classificacaoLiga = calcularClassificacao(timesLiga, partidasLiga);

  function excluirTimePorId(idTime: number) {
    const alvo = times.find((t: Time) => t.id === idTime);
    if (!alvo) return;

    setFolgasPorFase((prev) => {
      const atualizado: Record<string, string> = {};
      for (const [fase, equipe] of Object.entries(prev)) {
        if (equipe !== alvo.nome) {
          atualizado[fase] = equipe;
        }
      }
      return atualizado;
    });

    setSorteador(
      (prev: EstadoSorteador): EstadoSorteador => ({
        ...prev,
        aviso: null,
        times: prev.times.filter((t: Time) => t.id !== idTime),
        partidas: prev.partidas.filter(
          (p: Partida) => p.timeA !== alvo.nome && p.timeB !== alvo.nome,
        ),
      }),
    );

    if (timeJogador === idTime) {
      setTimeJogador("");
    }
    if (editandoTimeId === idTime) {
      setEditandoTimeId(null);
      setNovoNomeTimeEditado("");
    }
    if (editandoJogadorChave?.timeId === idTime) {
      setEditandoJogadorChave(null);
      setTimeDestinoEdicaoId("");
    }
  }

  function handleExcluirTimeSelecionado() {
    setAviso(null);
    if (timeJogador === "" || !timeSelecionado) {
      setAviso("Selecione um time no campo de jogador para excluir.");
      return;
    }
    excluirTimePorId(timeSelecionado.id);
  }

  function iniciarEdicaoTime(time: Time) {
    setAviso(null);
    setEditandoTimeId(time.id);
    setNovoNomeTimeEditado(time.nome);
  }

  function cancelarEdicaoTime() {
    setEditandoTimeId(null);
    setNovoNomeTimeEditado("");
  }

  function salvarEdicaoTime(idTime: number) {
    setAviso(null);
    const nomeLimpo = novoNomeTimeEditado.trim();
    if (!nomeLimpo) {
      setAviso("Por favor, insira um nome válido para o time.");
      return;
    }

    const timeAtual = times.find((t: Time) => t.id === idTime);
    if (!timeAtual) return;

    const nomeAntigo = timeAtual.nome;
    if (nomeAntigo !== nomeLimpo) {
      setFolgasPorFase((prev) => {
        const atualizado: Record<string, string> = {};
        for (const [fase, equipe] of Object.entries(prev)) {
          atualizado[fase] = equipe === nomeAntigo ? nomeLimpo : equipe;
        }
        return atualizado;
      });
    }

    setSorteador(
      (prev: EstadoSorteador): EstadoSorteador => ({
        ...prev,
        aviso: null,
        times: prev.times.map((t: Time) =>
          t.id === idTime ? { ...t, nome: nomeLimpo } : t,
        ),
        partidas: prev.partidas.map((p: Partida) => ({
          ...p,
          timeA: p.timeA === nomeAntigo ? nomeLimpo : p.timeA,
          timeB: p.timeB === nomeAntigo ? nomeLimpo : p.timeB,
        })),
      }),
    );

    setEditandoTimeId(null);
    setNovoNomeTimeEditado("");
  }

  function excluirJogadorDoTime(idTime: number, idJogador: number) {
    setAviso(null);
    setSorteador(
      (prev: EstadoSorteador): EstadoSorteador => ({
        ...prev,
        aviso: null,
        times: prev.times.map((t: Time) =>
          t.id === idTime
            ? {
                ...t,
                jogadores: t.jogadores.filter(
                  (j: Jogador) => j.id !== idJogador,
                ),
              }
            : t,
        ),
      }),
    );

    if (
      editandoJogadorChave?.timeId === idTime &&
      editandoJogadorChave?.jogadorId === idJogador
    ) {
      setEditandoJogadorChave(null);
      setTimeDestinoEdicaoId("");
    }
  }

  function iniciarEdicaoJogador(idTime: number, jogador: Jogador) {
    setAviso(null);
    setEditandoJogadorChave({ timeId: idTime, jogadorId: jogador.id });
    setNomeJogadorEditado(jogador.nome);
    setPosicaoJogadorEditada(jogador.posicao);
    setNumeroJogadorEditado(jogador.numero);
    setTimeDestinoEdicaoId(idTime);
  }

  function cancelarEdicaoJogador() {
    setEditandoJogadorChave(null);
    setNomeJogadorEditado("");
    setPosicaoJogadorEditada("");
    setNumeroJogadorEditado("");
    setTimeDestinoEdicaoId("");
  }

  function salvarEdicaoJogador(idTimeOrigem: number, idJogador: number) {
    setAviso(null);
    const timeOrigem = times.find((t: Time) => t.id === idTimeOrigem);
    const jogadorOriginal = timeOrigem?.jogadores.find(
      (j: Jogador) => j.id === idJogador,
    );
    if (!timeOrigem || !jogadorOriginal) return;

    if (!nomeJogadorEditado.trim() || !posicaoJogadorEditada) {
      setAviso("Preencha o nome e a posição do jogador.");
      return;
    }

    const numeroFinal =
      typeof numeroJogadorEditado === "number" ? numeroJogadorEditado : 0;
    if (numeroFinal <= 0) {
      setAviso("Informe um número de camisa maior que zero.");
      return;
    }

    const idDestino =
      timeDestinoEdicaoId === "" ? idTimeOrigem : timeDestinoEdicaoId;
    const timeDestino = times.find((t: Time) => t.id === idDestino);
    if (!timeDestino) {
      setAviso("Time de destino inválido.");
      return;
    }

    if (idDestino === idTimeOrigem) {
      const numeroEmUsoPorOutro = timeOrigem.jogadores.some(
        (j: Jogador) => j.id !== idJogador && j.numero === numeroFinal,
      );
      if (numeroEmUsoPorOutro) {
        setAviso(
          `O número ${numeroFinal} já está sendo usado no time ${timeOrigem.nome}.`,
        );
        return;
      }

      setSorteador(
        (prev: EstadoSorteador): EstadoSorteador => ({
          ...prev,
          aviso: null,
          times: prev.times.map((t: Time) =>
            t.id === idTimeOrigem
              ? {
                  ...t,
                  jogadores: t.jogadores.map((j: Jogador) =>
                    j.id === idJogador
                      ? {
                          ...j,
                          nome: nomeJogadorEditado.trim(),
                          posicao: posicaoJogadorEditada,
                          numero: numeroFinal,
                        }
                      : j,
                  ),
                }
              : t,
          ),
        }),
      );

      cancelarEdicaoJogador();
      return;
    }

    if (timeDestino.jogadores.length >= LIMITE_JOGADORES) {
      setAviso(
        `O time ${timeDestino.nome} já atingiu o limite de ${LIMITE_JOGADORES} jogadores.`,
      );
      return;
    }

    const numeroEmUsoNoDestino = timeDestino.jogadores.some(
      (j: Jogador) => j.numero === numeroFinal,
    );
    if (numeroEmUsoNoDestino) {
      setAviso(
        `O número ${numeroFinal} já está sendo usado no time ${timeDestino.nome}.`,
      );
      return;
    }

    const jogadorTransferido: Jogador = {
      ...jogadorOriginal,
      nome: nomeJogadorEditado.trim(),
      posicao: posicaoJogadorEditada,
      numero: numeroFinal,
    };

    setSorteador(
      (prev: EstadoSorteador): EstadoSorteador => ({
        ...prev,
        aviso: `Jogador ${jogadorTransferido.nome} transferido de ${timeOrigem.nome} para ${timeDestino.nome}.`,
        times: prev.times.map((t: Time) => {
          if (t.id === idTimeOrigem) {
            return {
              ...t,
              jogadores: t.jogadores.filter((j: Jogador) => j.id !== idJogador),
            };
          }
          if (t.id === idDestino) {
            return {
              ...t,
              jogadores: [...t.jogadores, jogadorTransferido],
            };
          }
          return t;
        }),
      }),
    );

    cancelarEdicaoJogador();
  }

  function handleLimparSorteio() {
    setFolgasPorFase({});
    setSorteador(
      (prev: EstadoSorteador): EstadoSorteador => ({
        ...prev,
        aviso: null,
        partidas: [],
      }),
    );
  }

  function handleAdicionarTime() {
    setAviso(null);
    if (!nomeTime.trim()) {
      setAviso("Por favor, insira o nome do time.");
      return;
    }

    setSorteador(
      (prev: EstadoSorteador): EstadoSorteador => ({
        ...prev,
        aviso: null,
        times: [
          ...prev.times,
          { id: Date.now(), nome: nomeTime.trim(), jogadores: [] },
        ],
      }),
    );
    setNomeTime("");
  }

  function handleAdicionarJogador() {
    setAviso(null);
    if (timeJogador === "" || !timeSelecionado) {
      setAviso("Por favor, selecione o time do jogador.");
      return;
    }

    if (timeSelecionado.jogadores.length >= LIMITE_JOGADORES) {
      setAviso("Limite de jogadores atingido neste time!");
      return;
    }

    if (!nomeJogador.trim() || !posicaoJogador) {
      setAviso("Por favor, insira o nome do jogador e selecione a posição.");
      return;
    }

    const numeroFinal = typeof numeroJogador === "number" ? numeroJogador : 0;
    if (numeroFinal <= 0) {
      setAviso("Por favor, informe um número de camisa maior que zero.");
      return;
    }

    if (
      timeSelecionado.jogadores.some((j: Jogador) => j.numero === numeroFinal)
    ) {
      setAviso(
        `O número ${numeroFinal} já está sendo usado no time ${timeSelecionado.nome}.`,
      );
      return;
    }

    const novoJogador: Jogador = {
      id: Date.now(),
      nome: nomeJogador.trim(),
      posicao: posicaoJogador,
      numero: numeroFinal,
    };

    setSorteador(
      (prev: EstadoSorteador): EstadoSorteador => ({
        ...prev,
        aviso: null,
        times: prev.times.map((time: Time) =>
          time.id === timeJogador
            ? { ...time, jogadores: [...time.jogadores, novoJogador] }
            : time,
        ),
      }),
    );

    setNomeJogador("");
    setPosicaoJogador("");
    setNumeroJogador("");
  }

  function handleSortear() {
    setAviso(null);
    setFolgasPorFase({});
    const minimoNecessario = MINIMO_TIMES[modoTorneio];

    if (times.length < minimoNecessario) {
      setAviso(
        `Para o modo selecionado, cadastre pelo menos ${minimoNecessario} times. (Atuais: ${times.length})`,
      );
      return;
    }

    const minimoJogadores = MINIMO_JOGADORES_POR_TIME[modoTorneio];
    const timesInsuficientes = times.filter(
      (time: Time) => time.jogadores.length < minimoJogadores,
    );

    if (timesInsuficientes.length > 0) {
      setAviso(
        `Os seguintes times não possuem jogadores suficientes para o modo selecionado (${minimoJogadores} jogadores): ${timesInsuficientes
          .map((t: Time) => t.nome)
          .join(", ")}`,
      );
      return;
    }

    const embaralhados = [...times].sort(() => Math.random() - 0.5);
    const baseId = Date.now();
    const contadorId = 1;

    if (modoTorneio === "liga") {
      const { partidas: jogosLiga } = gerarConfrontosTodosContraTodos(
        embaralhados.map((t: Time) => t.nome),
        modoTorneio,
        baseId,
        contadorId,
      );
      setPartidas(jogosLiga);
      return;
    }

    if (modoTorneio === "mata-mata") {
      const { partidasFase, equipeComFolga } = gerarConfrontosEliminatorios(
        embaralhados.map((t: Time) => t.nome),
        "fase1",
        modoTorneio,
        baseId,
        contadorId,
      );
      registrarFolgaDaFase("fase1", equipeComFolga);
      setPartidas(partidasFase);
      return;
    }

    const capacidadeMaximaGrupos = MAXIMO_TIMES_POR_GRUPO * 2;
    const selecionados = embaralhados.slice(0, capacidadeMaximaGrupos);
    const excedentes = embaralhados.slice(capacidadeMaximaGrupos);

    if (excedentes.length > 0) {
      setAviso(
        `Limite máximo de ${MAXIMO_TIMES_POR_GRUPO} times por grupo atingido. Times fora dos grupos: ${excedentes
          .map((t: Time) => t.nome)
          .join(", ")}`,
      );
    }

    const metade = Math.min(
      MAXIMO_TIMES_POR_GRUPO,
      Math.ceil(selecionados.length / 2),
    );
    const grupos = [
      selecionados.slice(0, metade),
      selecionados.slice(metade, metade + MAXIMO_TIMES_POR_GRUPO),
    ];

    const geradas: Partida[] = [];
    let proximoContador = contadorId;

    grupos.forEach((grupo: Time[], idx: number) => {
      const letraGrupo = idx === 0 ? "A" : "B";
      const res = gerarConfrontosTodosContraTodos(
        grupo.map((t: Time) => t.nome),
        modoTorneio,
        baseId,
        proximoContador,
        letraGrupo,
        "grupos",
      );
      geradas.push(...res.partidas);
      proximoContador = res.proximoContador;
    });

    setPartidas(geradas);
  }

  function handleAtualizarPlacar(
    idPartida: number,
    lado: "placarA" | "placarB",
    valor: number | "",
  ) {
    setPartidas((prev: Partida[]) =>
      prev.map((partida: Partida) => {
        if (partida.id !== idPartida) return partida;
        const atualizado = { ...partida, [lado]: valor };
        const temA = typeof atualizado.placarA === "number";
        const temB = typeof atualizado.placarB === "number";
        return {
          ...atualizado,
          finalizada: temA && temB && atualizado.placarA !== atualizado.placarB,
        };
      }),
    );
  }

  function handleAlternarTieBreak(idPartida: number, marcado: boolean) {
    setPartidas((prev: Partida[]) =>
      prev.map((partida: Partida) =>
        partida.id === idPartida ? { ...partida, tieBreak: marcado } : partida,
      ),
    );
  }

  function avancarFaseDeLista(
    jogosFaseAtual: Partida[],
    nomeProximaFase: string,
    nomeFaseAtual?: string,
  ) {
    const vencedores: string[] = [];
    for (const jogo of jogosFaseAtual) {
      const vencedor = obterVencedor(jogo);
      if (!vencedor) {
        setAviso(
          "Preencha os placares válidos (sem empate) de todas as partidas da fase atual.",
        );
        return;
      }
      vencedores.push(vencedor);
    }

    const folgaFaseAtual = nomeFaseAtual ? folgasPorFase[nomeFaseAtual] : null;
    const participantesProximaFase = folgaFaseAtual
      ? [...vencedores, folgaFaseAtual]
      : vencedores;

    if (participantesProximaFase.length < 2) {
      setAviso("O torneio já possui um vencedor definido.");
      return;
    }

    const { partidasFase, equipeComFolga } = gerarConfrontosEliminatorios(
      participantesProximaFase,
      nomeProximaFase,
      modoTorneio,
      Date.now(),
      1,
    );

    registrarFolgaDaFase(nomeProximaFase, equipeComFolga);

    if (partidasFase.length > 0) {
      setPartidas((prev: Partida[]) => [...prev, ...partidasFase]);
    }
  }

  function criarFaseMataMata() {
    setAviso(null);

    if (modoTorneio === "grupos-mata-mata") {
      const jogosGrupos = partidas.filter((p: Partida) => p.fase === "grupos");
      const todosGruposFinalizados =
        jogosGrupos.length > 0 &&
        jogosGrupos.every((p: Partida) => obterVencedor(p) !== null);

      const eliminatoriasExistentes = partidas.filter((p: Partida) =>
        Boolean(p.fase && p.fase !== "grupos"),
      );

      if (todosGruposFinalizados && eliminatoriasExistentes.length === 0) {
        const topA = obterClassificadosGrupo(classificacaoGrupoA);
        const topB = obterClassificadosGrupo(classificacaoGrupoB);

        if (topA.length < 2 || topB.length < 2) {
          setAviso(
            "É necessário ter ao menos 2 times em cada grupo para avançar os 2 primeiros colocados.",
          );
          return;
        }

        const classificados = montarCruzamentoGrupos(topA, topB);
        const nomeFaseInicial = classificados.length === 2 ? "final" : "fase1";
        const { partidasFase, equipeComFolga } = gerarConfrontosEliminatorios(
          classificados,
          nomeFaseInicial,
          modoTorneio,
          Date.now(),
          1,
        );

        registrarFolgaDaFase(nomeFaseInicial, equipeComFolga);

        if (partidasFase.length > 0) {
          setPartidas((prev: Partida[]) => [...prev, ...partidasFase]);
        }
        return;
      }

      if (eliminatoriasExistentes.length > 0) {
        const ultimaFaseNome =
          eliminatoriasExistentes[eliminatoriasExistentes.length - 1].fase;

        if (!ultimaFaseNome || ultimaFaseNome === "final") {
          setAviso("A fase final já foi gerada.");
          return;
        }

        const jogosUltimaFase = eliminatoriasExistentes.filter(
          (p: Partida) => p.fase === ultimaFaseNome,
        );
        const proximoNumero = obterNumeroProximaFase(partidas);
        const proximaFaseNome =
          jogosUltimaFase.length === 1 ? "final" : `fase${proximoNumero}`;

        avancarFaseDeLista(jogosUltimaFase, proximaFaseNome, ultimaFaseNome);
        return;
      }

      setAviso(
        "Finalize todos os jogos da fase de grupos (sem empates) antes de iniciar a fase eliminatória.",
      );
      return;
    }

    if (modoTorneio === "mata-mata") {
      if (partidas.length === 0) {
        setAviso("Sorteie as partidas primeiro.");
        return;
      }

      const ultimaFaseNome = partidas[partidas.length - 1].fase;
      if (ultimaFaseNome === "final") {
        setAviso("A fase final já foi gerada.");
        return;
      }

      const jogosUltimaFase = ultimaFaseNome
        ? partidas.filter((p: Partida) => p.fase === ultimaFaseNome)
        : partidas;
      const proximoNumero = obterNumeroProximaFase(partidas);
      const proximaFaseNome =
        jogosUltimaFase.length === 1 ? "final" : `fase${proximoNumero}`;

      avancarFaseDeLista(
        jogosUltimaFase,
        proximaFaseNome,
        ultimaFaseNome ?? undefined,
      );
    }
  }

  function renderTabelaPartidas(lista: Partida[], mostrarGrupo: boolean) {
    return (
      <table className="tabela-time">
        <thead>
          <tr>
            <th>Jogo</th>
            <th>Time A</th>
            <th>Placar</th>
            <th>Time B</th>
            <th>Tie-break</th>
            {mostrarGrupo && <th>Grupo</th>}
            <th>Modo</th>
          </tr>
        </thead>
        <tbody>
          {lista.map((partida: Partida, index: number) => {
            const marcadoTieBreak =
              typeof partida.tieBreak === "boolean"
                ? partida.tieBreak
                : ehJogoTieBreak(partida);

            return (
              <tr key={partida.id}>
                <td>{index + 1}</td>
                <td>{partida.timeA}</td>
                <td>
                  <input
                    type="number"
                    min={0}
                    value={partida.placarA ?? ""}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      handleAtualizarPlacar(
                        partida.id,
                        "placarA",
                        e.target.value === "" ? "" : Number(e.target.value),
                      )
                    }
                  />
                  {" x "}
                  <input
                    type="number"
                    min={0}
                    value={partida.placarB ?? ""}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      handleAtualizarPlacar(
                        partida.id,
                        "placarB",
                        e.target.value === "" ? "" : Number(e.target.value),
                      )
                    }
                  />
                </td>
                <td>{partida.timeB}</td>
                <td>
                  <input
                    type="checkbox"
                    checked={marcadoTieBreak}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      handleAlternarTieBreak(partida.id, e.target.checked)
                    }
                  />
                </td>
                {mostrarGrupo && <td>{partida.grupo ?? "-"}</td>}
                <td>{partida.modo}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  }

  function renderTabelaClassificacao(
    titulo: string,
    linhas: LinhaClassificacao[],
  ) {
    return (
      <section className="time-card">
        <h2 className="time-titulo">{titulo}</h2>
        <table className="tabela-time">
          <thead>
            <tr>
              <th>#</th>
              <th>Time</th>
              <th>J</th>
              <th>V</th>
              <th>D</th>
              <th>Pts</th>
              <th>Pró</th>
              <th>Contra</th>
              <th>Saldo</th>
            </tr>
          </thead>
          <tbody>
            {linhas.map((linha: LinhaClassificacao, idx: number) => (
              <tr key={linha.time}>
                <td>{idx + 1}</td>
                <td>{linha.time}</td>
                <td>{linha.jogos}</td>
                <td>{linha.vitorias}</td>
                <td>{linha.derrotas}</td>
                <td>{linha.pontos}</td>
                <td>{linha.pro}</td>
                <td>{linha.contra}</td>
                <td>{linha.saldo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  }

  const ligaEncerrada =
    modoTorneio === "liga" &&
    partidasLiga.length > 0 &&
    partidasLiga.every((p: Partida) => obterVencedor(p) !== null);

  const campeaoLiga =
    ligaEncerrada && classificacaoLiga.length > 0
      ? classificacaoLiga[0].time
      : null;

  const campeao =
    modoTorneio === "liga"
      ? campeaoLiga
      : partidaFinal
        ? obterVencedor(partidaFinal)
        : null;

  return (
    <div className="sorteador-page">
      <h1>Sorteador</h1>

      {aviso && (
        <p className="aviso-sorteador" role="status">
          {aviso}
        </p>
      )}

      <section className="time-card regras-modos">
        <h2 className="time-titulo">Como funcionam os modos de torneio</h2>
        <ul>
          <li>
            <strong>Fase de Grupos + Mata-Mata:</strong> cada grupo terá até 4
            times, avançam os 2 primeiros de cada grupo (1º A × 2º B e 1º B × 2º
            A), e a fase eliminatória segue até sobrar 2 times na final.
          </li>
          <li>
            <strong>Mata-Mata:</strong> jogos eliminatórios até sobrar 2 times.
          </li>
          <li>
            <strong>Liga:</strong> todos contra todos; quando acabar os jogos,
            haverá um campeão.
          </li>
        </ul>
      </section>

      <fieldset className="sorteador-fieldset">
        <div className="form-row">
          <input
            className="input-time"
            type="text"
            placeholder="Nome do time"
            value={nomeTime}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setNomeTime(e.target.value)
            }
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
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setNomeJogador(e.target.value)
            }
          />
          <input
            className="input-numero"
            type="number"
            min={1}
            placeholder="Número"
            value={numeroJogador}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setNumeroJogador(
                e.target.value === "" ? "" : Number(e.target.value),
              )
            }
          />
          <select
            className="select-posicao"
            value={posicaoJogador}
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              setPosicaoJogador(e.target.value as PosicaoJogador | "")
            }
          >
            <option value="">Selecione a posição</option>
            {POSICOES.map((posicao: PosicaoJogador) => (
              <option key={posicao} value={posicao}>
                {posicao}
              </option>
            ))}
          </select>
          <select
            className="select-time"
            value={timeJogador}
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              setTimeJogador(
                e.target.value === "" ? "" : Number(e.target.value),
              )
            }
          >
            <option value="">Informe o time do jogador</option>
            {times.map((time: Time) => (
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
        <button type="button" onClick={handleExcluirTimeSelecionado}>
          Excluir time
        </button>
      </fieldset>

      <div className="times-lista">
        {times.map((time: Time) => (
          <section key={time.id} className="time-card">
            {editandoTimeId === time.id ? (
              <div className="form-row">
                <input
                  type="text"
                  value={novoNomeTimeEditado}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setNovoNomeTimeEditado(e.target.value)
                  }
                />
                <button type="button" onClick={() => salvarEdicaoTime(time.id)}>
                  Salvar time
                </button>
                <button type="button" onClick={cancelarEdicaoTime}>
                  Cancelar
                </button>
              </div>
            ) : (
              <>
                <h2 className="time-titulo">{time.nome}</h2>
                <button type="button" onClick={() => iniciarEdicaoTime(time)}>
                  Editar time
                </button>
              </>
            )}

            <table className="tabela-time">
              <thead>
                <tr>
                  <th>Nome do jogador</th>
                  <th>Posição</th>
                  <th>Número</th>
                  <th>Time</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {time.jogadores.map((jogador: Jogador) => {
                  const estaEditandoJogador =
                    editandoJogadorChave?.timeId === time.id &&
                    editandoJogadorChave?.jogadorId === jogador.id;

                  return (
                    <tr key={jogador.id}>
                      {estaEditandoJogador ? (
                        <>
                          <td>
                            <input
                              type="text"
                              value={nomeJogadorEditado}
                              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                setNomeJogadorEditado(e.target.value)
                              }
                            />
                          </td>
                          <td>
                            <select
                              value={posicaoJogadorEditada}
                              onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                                setPosicaoJogadorEditada(
                                  e.target.value as PosicaoJogador | "",
                                )
                              }
                            >
                              <option value="">Selecione a posição</option>
                              {POSICOES.map((posicao: PosicaoJogador) => (
                                <option key={posicao} value={posicao}>
                                  {posicao}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td>
                            <input
                              type="number"
                              min={1}
                              value={numeroJogadorEditado}
                              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                setNumeroJogadorEditado(
                                  e.target.value === ""
                                    ? ""
                                    : Number(e.target.value),
                                )
                              }
                            />
                          </td>
                          <td>
                            <select
                              value={timeDestinoEdicaoId}
                              onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                                setTimeDestinoEdicaoId(
                                  e.target.value === ""
                                    ? ""
                                    : Number(e.target.value),
                                )
                              }
                            >
                              {times.map((t: Time) => (
                                <option key={t.id} value={t.id}>
                                  {t.nome}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td>
                            <button
                              type="button"
                              onClick={() =>
                                salvarEdicaoJogador(time.id, jogador.id)
                              }
                            >
                              Salvar
                            </button>
                            <button
                              type="button"
                              onClick={cancelarEdicaoJogador}
                            >
                              Cancelar
                            </button>
                          </td>
                        </>
                      ) : (
                        <>
                          <td>{jogador.nome}</td>
                          <td>{jogador.posicao}</td>
                          <td>{jogador.numero}</td>
                          <td>{time.nome}</td>
                          <td>
                            <button
                              type="button"
                              onClick={() =>
                                iniciarEdicaoJogador(time.id, jogador)
                              }
                            >
                              Editar / Transferir
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                excluirJogadorDoTime(time.id, jogador.id)
                              }
                            >
                              Excluir jogador
                            </button>
                          </td>
                        </>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        ))}
      </div>

      <select
        value={modoTorneio}
        onChange={(e: ChangeEvent<HTMLSelectElement>) =>
          setModoTorneio(e.target.value as ModoTorneio)
        }
      >
        <option value="liga">Liga</option>
        <option value="grupos-mata-mata">Grupos + Mata-mata</option>
        <option value="mata-mata">Só Mata-mata</option>
      </select>

      {partidasLiga.length > 0 && (
        <section className="time-card tabela-jogos">
          <h2 className="time-titulo">Jogos - Liga</h2>
          {renderTabelaPartidas(partidasLiga, false)}
        </section>
      )}

      {partidasLiga.length > 0 &&
        renderTabelaClassificacao("Classificação - Liga", classificacaoLiga)}

      {partidasGrupos.length > 0 && (
        <section className="time-card tabela-jogos">
          <h2 className="time-titulo">Jogos - Fase de Grupos</h2>
          {renderTabelaPartidas(partidasGrupos, true)}
        </section>
      )}

      {partidasGrupoA.length > 0 &&
        renderTabelaClassificacao(
          "Classificação - Grupo A",
          classificacaoGrupoA,
        )}

      {partidasGrupoB.length > 0 &&
        renderTabelaClassificacao(
          "Classificação - Grupo B",
          classificacaoGrupoB,
        )}

      {fasesEliminatoriasOrdenadas.map((faseNome: string) => {
        const jogosDaFase = partidasEliminatorias.filter(
          (p: Partida) => p.fase === faseNome,
        );
        const timeFolgaFase = folgasPorFase[faseNome];
        return (
          <section key={faseNome} className="time-card tabela-jogos">
            <h2 className="time-titulo">
              Mata-Mata — {formatarTituloFase(faseNome)}
            </h2>
            {timeFolgaFase && (
              <p className="aviso-folga">
                Folga nesta fase: <strong>{timeFolgaFase}</strong> (avança
                direto para a próxima fase)
              </p>
            )}
            {renderTabelaPartidas(jogosDaFase, false)}
          </section>
        );
      })}

      {campeao && (
        <section className="time-card">
          <h2 className="time-titulo">Campeão</h2>
          <p>{campeao}</p>
        </section>
      )}

      <button type="button" onClick={handleSortear}>
        Sortear
      </button>
      <button type="button" onClick={handleLimparSorteio}>
        Limpar
      </button>

      {(modoTorneio === "mata-mata" || modoTorneio === "grupos-mata-mata") &&
        partidas.length > 0 && (
          <button type="button" onClick={criarFaseMataMata}>
            Gerar próxima fase eliminatória
          </button>
        )}
    </div>
  );
}

export default Sorteador;
