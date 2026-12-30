interface SecaoHistoria {
  id: string;
  titulo: string;
  texto: string;
}

const secoesHistoria: SecaoHistoria[] = [
  {
    id: "origem",
    titulo: "Origem do volleyball",
    texto:
      "O voleibol foi criado em 1895, nos Estados Unidos, pelo professor de Educação Física William George Morgan, que trabalhava na Associação Cristã de Moços (ACM). Na época, Morgan buscava desenvolver uma atividade física menos intensa e com menor contato físico que o basquete, principalmente para pessoas mais velhas. Inicialmente, o esporte recebeu o nome de mintonette. Em 1896, durante uma demonstração da modalidade, o professor Alfred T. Halstead sugeriu o nome volleyball, inspirado no movimento de rebater a bola no ar. Com o passar do tempo, o esporte passou a conquistar cada vez mais praticantes.",
  },
  {
    id: "expansao-mundo",
    titulo: "A expansão do voleibol pelo mundo",
    texto:
      "No início do século XX, o voleibol começou a se espalhar por diversos países, tornando-se popular em diferentes continentes. Em 1947, foi fundada a Federação Internacional de Voleibol (FIVB), organização responsável por regulamentar e promover a modalidade mundialmente. O primeiro Campeonato Mundial masculino aconteceu em 1949, enquanto a competição feminina teve sua primeira edição em 1952. Esses eventos contribuíram para o crescimento e a profissionalização do esporte.",
  },
  {
    id: "chegada-brasil",
    titulo: "A chegada do voleibol ao Brasil",
    texto:
      "O voleibol chegou ao Brasil em 1915 e começou a ganhar popularidade, principalmente em escolas e clubes esportivos. Ao longo das décadas, a modalidade conquistou cada vez mais espaço no país. Em 1954, foi fundada a Confederação Brasileira de Voleibol (CBV), responsável pela organização e desenvolvimento do esporte nacional. Desde então, o Brasil passou a se destacar em competições internacionais, conquistando importantes títulos nas categorias masculina e feminina.",
  },
  {
    id: "olimpiadas",
    titulo: "O voleibol nos Jogos Olímpicos",
    texto:
      "Em 1964, durante os Jogos Olímpicos de Tóquio, no Japão, o voleibol foi incluído oficialmente no programa olímpico, com disputas nas categorias masculina e feminina. A partir desse momento, o esporte ganhou ainda mais visibilidade internacional, atraindo novos praticantes e ampliando o interesse do público. Ao longo dos anos, suas regras e técnicas passaram por diversas mudanças, tornando as partidas mais dinâmicas e competitivas.",
  },
  {
    id: "volei-praia",
    titulo: "O voleibol de praia",
    texto:
      "O voleibol de praia surgiu na década de 1920 nos Estados Unidos, sendo inspirado no voleibol tradicional. Diferente do voleibol em quadra, o voleibol de praia é jogado em uma quadra de areia, com duas equipes de dois jogadores cada. A modalidade ganhou popularidade ao longo dos anos e foi incluída nos Jogos Olímpicos em 1996. O Brasil tem uma forte tradição no voleibol de praia, com equipes nacionais que conquistaram títulos em competições internacionais.",
  },
  {
    id: "atualidade",
    titulo: "O voleibol na atualidade",
    texto:
      "Atualmente, o voleibol é um dos esportes mais praticados e acompanhados do mundo, presente em escolas, clubes, projetos sociais e competições profissionais. O Brasil se consolidou como uma das grandes potências da modalidade, acumulando conquistas expressivas em campeonatos mundiais e Jogos Olímpicos. Além de promover a atividade física, o esporte desenvolve habilidades como trabalho em equipe, disciplina, comunicação e cooperação. Ao longo de mais de um século de história, o voleibol passou de uma atividade recreativa para um esporte de alcance mundial, conquistando milhões de praticantes e admiradores.",
  },
];

function Historia() {
  return (
    <section className="historia">
      <h1>História do Volleyball</h1>

      {secoesHistoria.map((secao) => (
        <article key={secao.id} className="historia-bloco">
          <h2>{secao.titulo}</h2>
          <p>{secao.texto}</p>
        </article>
      ))}
    </section>
  );
}

export default Historia;
