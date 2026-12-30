import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

export type PosicaoJogador =
  | "Levantador"
  | "Ponteiro"
  | "Central"
  | "Líbero"
  | "Oposto";

export type ModoTorneio = "liga" | "grupos-mata-mata" | "mata-mata";

export interface Jogador {
  id: number;
  nome: string;
  posicao: PosicaoJogador | "";
  numero: number;
}

export interface Time {
  id: number;
  nome: string;
  jogadores: Jogador[];
}

export interface Partida {
  id: number;
  timeA: string;
  timeB: string;
  modo: ModoTorneio;
  grupo?: "A" | "B";
  fase?: string;
  placarA?: number | "";
  placarB?: number | "";
  finalizada?: boolean;
  tieBreak?: boolean;
}

export interface SnapshotPlacar {
  pontos: [number, number];
  sets: [number, number];
  placarSets: Array<[number, number]>;
  setAtual: number;
  saque: 0 | 1;
}

export interface EstadoPlacar {
  nomes: [string, string];
  pontos: [number, number];
  sets: [number, number];
  placarSets: Array<[number, number]>;
  setAtual: number;
  saque: 0 | 1;
  historico: SnapshotPlacar[];
  vencedorJogo: number | null;
}

export interface EstadoSorteador {
  times: Time[];
  modoTorneio: ModoTorneio;
  partidas: Partida[];
  aviso: string | null;
}

interface PersistedState {
  placar: EstadoPlacar;
  sorteador: EstadoSorteador;
}

const STORAGE_KEY = "volleyball-torneio-estado";

export const ESTADO_INICIAL_PLACAR: EstadoPlacar = {
  nomes: ["Time A", "Time B"],
  pontos: [0, 0],
  sets: [0, 0],
  placarSets: [],
  setAtual: 1,
  saque: 0,
  historico: [],
  vencedorJogo: null,
};

export const ESTADO_INICIAL_SORTEADOR: EstadoSorteador = {
  times: [],
  modoTorneio: "liga",
  partidas: [],
  aviso: null,
};

function normalizarPar(par: unknown): [number, number] {
  if (Array.isArray(par) && par.length >= 2) {
    return [Number(par[0]) || 0, Number(par[1]) || 0];
  }
  return [0, 0];
}

function normalizarSnapshot(item: unknown): SnapshotPlacar {
  const obj =
    item && typeof item === "object" ? (item as Partial<SnapshotPlacar>) : {};
  const saqueNum: 0 | 1 = obj.saque === 1 ? 1 : 0;

  return {
    pontos: normalizarPar(obj.pontos),
    sets: normalizarPar(obj.sets),
    placarSets: Array.isArray(obj.placarSets)
      ? obj.placarSets.map((p: unknown) => normalizarPar(p))
      : [],
    setAtual:
      typeof obj.setAtual === "number" && obj.setAtual >= 1 ? obj.setAtual : 1,
    saque: saqueNum,
  };
}

function carregarEstadoSalvo(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        placar: {
          ...ESTADO_INICIAL_PLACAR,
          nomes: [...ESTADO_INICIAL_PLACAR.nomes],
          pontos: [...ESTADO_INICIAL_PLACAR.pontos],
          sets: [...ESTADO_INICIAL_PLACAR.sets],
        },
        sorteador: {
          ...ESTADO_INICIAL_SORTEADOR,
          times: [],
          partidas: [],
        },
      };
    }

    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const placarParsed =
      parsed.placar && typeof parsed.placar === "object"
        ? (parsed.placar as Partial<EstadoPlacar>)
        : {};
    const sorteadorParsed =
      parsed.sorteador && typeof parsed.sorteador === "object"
        ? (parsed.sorteador as Partial<EstadoSorteador>)
        : {};

    const nomesSalvos: [string, string] =
      Array.isArray(placarParsed.nomes) && placarParsed.nomes.length >= 2
        ? [String(placarParsed.nomes[0]), String(placarParsed.nomes[1])]
        : [...ESTADO_INICIAL_PLACAR.nomes];

    const vencedorSalvo: number | null =
      placarParsed.vencedorJogo === 0 || placarParsed.vencedorJogo === 1
        ? placarParsed.vencedorJogo
        : null;

    const modoSalvo: ModoTorneio =
      sorteadorParsed.modoTorneio === "liga" ||
      sorteadorParsed.modoTorneio === "grupos-mata-mata" ||
      sorteadorParsed.modoTorneio === "mata-mata"
        ? sorteadorParsed.modoTorneio
        : "liga";

    return {
      placar: {
        nomes: nomesSalvos,
        pontos: normalizarPar(placarParsed.pontos),
        sets: normalizarPar(placarParsed.sets),
        placarSets: Array.isArray(placarParsed.placarSets)
          ? placarParsed.placarSets.map((p: unknown) => normalizarPar(p))
          : [],
        setAtual:
          typeof placarParsed.setAtual === "number" &&
          placarParsed.setAtual >= 1
            ? placarParsed.setAtual
            : 1,
        saque: placarParsed.saque === 1 ? 1 : 0,
        historico: Array.isArray(placarParsed.historico)
          ? placarParsed.historico.map((h: unknown) => normalizarSnapshot(h))
          : [],
        vencedorJogo: vencedorSalvo,
      },
      sorteador: {
        times: Array.isArray(sorteadorParsed.times)
          ? (sorteadorParsed.times as Time[])
          : [],
        modoTorneio: modoSalvo,
        partidas: Array.isArray(sorteadorParsed.partidas)
          ? (sorteadorParsed.partidas as Partida[])
          : [],
        aviso:
          typeof sorteadorParsed.aviso === "string"
            ? sorteadorParsed.aviso
            : null,
      },
    };
  } catch {
    return {
      placar: {
        ...ESTADO_INICIAL_PLACAR,
        nomes: [...ESTADO_INICIAL_PLACAR.nomes],
        pontos: [...ESTADO_INICIAL_PLACAR.pontos],
        sets: [...ESTADO_INICIAL_PLACAR.sets],
      },
      sorteador: {
        ...ESTADO_INICIAL_SORTEADOR,
        times: [],
        partidas: [],
      },
    };
  }
}

export interface TorneioContextValue {
  placar: EstadoPlacar;
  setPlacar: Dispatch<SetStateAction<EstadoPlacar>>;
  sorteador: EstadoSorteador;
  setSorteador: Dispatch<SetStateAction<EstadoSorteador>>;
}

const TorneioContext = createContext<TorneioContextValue | null>(null);

export function TorneioProvider({ children }: { children: ReactNode }) {
  const [inicial] = useState<PersistedState>(() => carregarEstadoSalvo());
  const [placar, setPlacar] = useState<EstadoPlacar>(inicial.placar);
  const [sorteador, setSorteador] = useState<EstadoSorteador>(
    inicial.sorteador,
  );

  useEffect(() => {
    try {
      const payload: PersistedState = { placar, sorteador };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      /* Armazenamento opcional. */
    }
  }, [placar, sorteador]);

  const valorContexto: TorneioContextValue = {
    placar,
    setPlacar,
    sorteador,
    setSorteador,
  };

  return (
    <TorneioContext.Provider value={valorContexto}>
      {children}
    </TorneioContext.Provider>
  );
}

export function useTorneio(): TorneioContextValue {
  const ctx = useContext(TorneioContext);
  if (!ctx) {
    throw new Error("useTorneio deve ser usado dentro de TorneioProvider");
  }
  return ctx;
}
