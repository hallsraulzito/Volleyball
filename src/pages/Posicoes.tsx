interface PosicaoInfo {
  titulo: string;
  responsabilidades: string[];
}

const posicoes: PosicaoInfo[] = [
  {
    titulo: "Levantador",
    responsabilidades: [
      "Levantar, armar as jogadas e distribuir a bola para os atacantes.",
      "Sacar de forma estratégica, utilizando saques flutuantes ou potentes para dificultar a recepção adversária.",
      "Bloquear ataques adversários na saída de rede.",
      "Eventualmente pode atacar, dependendo da situação do jogo e da posição em quadra (como na bola de segunda).",
      "Quando está no fundo, participa da defesa conforme a movimentação do time.",
    ],
  },
  {
    titulo: "Ponteiro",
    responsabilidades: [
      "Receber o saque adversário, realizando passes de qualidade para facilitar a organização do ataque.",
      "Atacar principalmente pelas extremidades da rede, buscando espaços vazios na defesa adversária.",
      "Realizar ataques do fundo de quadra, saltando atrás da linha dos 3 metros.",
      "Participar do bloqueio, ajudando a impedir os ataques adversários, podendo formar bloqueios duplos ou triplos.",
      "Atuar na defesa do fundo de quadra, adaptando seu posicionamento de acordo com o rodízio e a formação do bloqueio.",
      "Quando está na linha de frente, ajudar a defender a diagonal, especialmente quando o ataque adversário vem do ponteiro da outra equipe.",
      "Sacar, buscando dificultar a recepção adversária e criar oportunidades de contra-ataque.",
    ],
  },
  {
    titulo: "Central",
    responsabilidades: [
      "Bloquear ataques adversários, especialmente os ataques rápidos e de meio de rede.",
      "Atacar bolas rápidas e de meio de rede, aproveitando a proximidade da rede para finalizar jogadas.",
      "Sacar de forma estratégica, utilizando saques flutuantes ou potentes para dificultar a recepção adversária.",
      "Quando está no fundo e não foi substituído pelo líbero, atuar na defesa.",
    ],
  },
  {
    titulo: "Oposto",
    responsabilidades: [
      "Atacar principalmente pelo lado direito da rede, sendo uma das principais opções ofensivas da equipe.",
      "Realizar ataques do fundo de quadra, saltando atrás da linha dos 3 metros.",
      "Participar do bloqueio, ajudando a impedir os ataques dos ponteiros e centrais adversários.",
      "Sacar, buscando dificultar a recepção adversária e criar oportunidades de contra-ataque.",
      "Participar da defesa, ajudando a recuperar bolas atacadas pelo adversário.",
      "Realizar a cobertura dos ataques dos companheiros, preparando-se para defender bolas que retornam do bloqueio adversário.",
    ],
  },
  {
    titulo: "Líbero",
    responsabilidades: [
      "Receber o saque adversário com qualidade, direcionando a bola ao levantador para facilitar a organização do ataque.",
      "Defender os ataques adversários, evitando que a bola toque o chão, incluindo largadas e bolas de meia-força.",
      "Organizar a defesa do fundo de quadra, comunicando-se com os companheiros sobre bolas curtas, espaços vazios e responsabilidades de defesa.",
      "Realizar a cobertura do bloqueio, posicionando-se para defender bolas que retornam após o contato com o bloqueio adversário.",
      "Assumir o levantamento quando o levantador não consegue realizar a jogada, utilizando toque ou manchete, respeitando as regras específicas da zona de ataque.",
      "Atuar exclusivamente na linha de trás, ocupando as posições 1, 5 e 6, geralmente substituindo os jogadores centrais durante a defesa.",
      "Utilizar uniforme de cor diferente dos demais jogadores. Suas substituições são ilimitadas, não contam como substituições regulares e devem envolver o jogador que substituiu anteriormente.",
      "Não pode sacar, bloquear ou tentar bloquear, nem completar um ataque quando a bola estiver totalmente acima da borda superior da rede.",
    ],
  },
];

function Posicoes() {
  return (
    <div className="posicoes-page">
      <h1>Posições do volleyball</h1>

      <div className="posicoes-lista">
        {posicoes.map((posicao) => (
          <section key={posicao.titulo} className="posicoes-card">
            <h2>{posicao.titulo}</h2>
            {posicao.responsabilidades.length > 0 && (
              <ul className="responsabilidades-lista">
                {posicao.responsabilidades.map((responsabilidade) => (
                  <li key={responsabilidade}>{responsabilidade}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

export default Posicoes;
