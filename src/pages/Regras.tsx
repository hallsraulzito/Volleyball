interface CategoriaRegra {
  titulo: string;
  regras: string[];
}

const categoriasRegras: CategoriaRegra[] = [
  {
    titulo: "Estrutura do jogo",
    regras: [
      "O voleibol é disputado entre duas equipes de seis jogadores em quadra, separadas por uma rede.",
      "O objetivo do jogo é fazer a bola tocar o chão da quadra adversária ou provocar uma infração da equipe adversária.",
      "Uma partida é disputada em melhor de cinco sets. A equipe que vencer três sets primeiro ganha a partida.",
      "Os quatro primeiros sets são disputados até 25 pontos, enquanto o quinto set, quando necessário, é disputado até 15 pontos. Em todos eles, é necessário abrir pelo menos dois pontos de vantagem.",
      "Cada equipe deve manter seis jogadores em quadra durante a partida, respeitando as regras de posicionamento e substituição.",
    ],
  },
  {
    titulo: "Início e pontuação",
    regras: [
      "Antes da partida, um sorteio determina qual equipe poderá escolher entre realizar o primeiro saque ou escolher o lado da quadra.",
      "Cada jogada vale um ponto, independentemente de qual equipe realizou o saque. Esse sistema é conhecido como rally point.",
      "Quando uma equipe vence uma jogada, conquista um ponto. Se já estava sacando, continua com o saque; caso contrário, ganha o direito de sacar.",
      "O saque é realizado atrás da linha de fundo da quadra, e a bola deve passar por cima da rede e chegar ao campo adversário.",
      "Após a autorização do árbitro, o jogador responsável pelo saque tem até oito segundos para executá-lo.",
      "A bola pode tocar na rede durante o saque, desde que atravesse corretamente para o campo adversário.",
    ],
  },
  {
    titulo: "Toques e jogadas",
    regras: [
      "Cada equipe pode realizar até três toques na bola antes de enviá-la ao campo adversário. O contato realizado durante o bloqueio não é contabilizado.",
      "A bola pode ser tocada com qualquer parte do corpo, incluindo mãos, braços, pernas, pés e cabeça.",
      "Não é permitido agarrar, segurar ou lançar a bola. O contato deve acontecer por meio de um toque ou golpe.",
      "Um jogador não pode tocar na bola duas vezes consecutivas, exceto em situações permitidas pelas regras, como após realizar um bloqueio.",
      "O bloqueio é uma ação defensiva realizada próximo à rede para impedir ou dificultar a passagem da bola adversária.",
      "O jogador que realiza o bloqueio pode tocar novamente na bola imediatamente após essa ação.",
      "Os jogadores da linha de trás possuem restrições para realizar ataques na zona de ataque quando a bola está inteiramente acima do bordo superior da rede.",
    ],
  },
  {
    titulo: "Posicionamento e movimentação",
    regras: [
      "Quando a equipe que estava recebendo o saque conquista o direito de sacar, seus jogadores devem realizar uma rotação no sentido horário.",
      "Os jogadores devem respeitar a ordem de rotação e as posições estabelecidas no momento em que o saque é realizado.",
      "Os jogadores da linha de trás não podem realizar bloqueios nem participar de um bloqueio efetivo.",
      "Durante a execução do saque, os jogadores devem respeitar as posições relativas estabelecidas pelas regras de posicionamento. Após o golpe de saque, podem se movimentar livremente pela quadra.",
    ],
  },
  {
    titulo: "Regras do líbero",
    regras: [
      "O líbero é um jogador especializado em defesa e recepção, responsável por reforçar o sistema defensivo da equipe.",
      "O líbero deve utilizar um uniforme de cor diferente e contrastante com o restante da equipe, facilitando sua identificação.",
      "O líbero pode substituir qualquer jogador que esteja ocupando uma posição da linha de trás, sem que essas trocas sejam contabilizadas como substituições regulares.",
      "As substituições do líbero são ilimitadas, mas deve existir uma jogada completa entre duas substituições consecutivas, salvo exceções previstas nas regras.",
      "As trocas envolvendo o líbero devem acontecer enquanto a bola estiver fora de jogo e antes do apito autorizando o próximo saque.",
      "O líbero não pode realizar bloqueios nem tentativas de bloqueio.",
      "O líbero não pode completar um ataque quando, no momento do contato, a bola estiver inteiramente acima do bordo superior da rede.",
      "Quando o líbero realiza um levantamento com toque de dedos dentro da zona de ataque, seus companheiros não podem completar um ataque com a bola inteiramente acima do bordo superior da rede.",
      "Quando o líbero realiza esse mesmo levantamento com toque de dedos fora da zona de ataque, seus companheiros podem atacar normalmente, inclusive com a bola acima da rede.",
      "Pelas regras oficiais da FIVB, o líbero não pode sacar.",
    ],
  },
  {
    titulo: "Infrações e limites da quadra",
    regras: [
      "A bola é considerada dentro quando toca o chão da quadra, incluindo as linhas de delimitação. Quando cai completamente fora dessas linhas, é considerada fora.",
      "O contato com a rede durante a ação de jogar a bola é considerado falta quando ocorre nas condições previstas pelas regras oficiais.",
      "A invasão do espaço adversário é permitida em determinadas situações, desde que não interfira na jogada. A invasão por baixo da rede também possui restrições específicas.",
      "Uma equipe perde a jogada quando comete uma infração, como exceder o número de toques, realizar um toque irregular ou cometer uma falta de posicionamento.",
      "A bola não pode ser tocada por um jogador que esteja completamente fora dos limites permitidos de participação na jogada.",
      "O jogo é interrompido quando a bola sai de jogo, toca o chão, ocorre uma infração ou o árbitro determina uma interrupção.",
    ],
  },
  {
    titulo: "Substituições e arbitragem",
    regras: [
      "Cada equipe pode realizar até seis substituições regulares por set, respeitando os procedimentos estabelecidos pelas regras oficiais.",
      "As substituições do líbero seguem regras próprias e não entram no limite das substituições regulares.",
      "Cada equipe pode solicitar até dois tempos de descanso por set, com duração de 30 segundos cada.",
      "O árbitro principal é responsável por conduzir a partida, aplicar as regras, marcar infrações e garantir o cumprimento do regulamento.",
      "O segundo árbitro auxilia na condução da partida, acompanhando situações como invasões, substituições e contatos com a rede.",
      "Após cada set, as equipes trocam de lado da quadra. No quinto set, essa troca acontece quando uma equipe alcança oito pontos.",
    ],
  },
];

function Regras() {
  return (
    <section className="regras">
      <h1>Regras do Volleyball</h1>

      {categoriasRegras.map((categoria) => (
        <article key={categoria.titulo} className="regra-categoria">
          <h2>{categoria.titulo}</h2>
          <ul>
            {categoria.regras.map((regra) => (
              <li key={regra}>{regra}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}

export default Regras;
