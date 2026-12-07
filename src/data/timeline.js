import { dataInicioNamoro } from "./site";

// A linha do tempo se atualiza sozinha: um marco a cada aniversário de namoro.
const meses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const frases = [
  "Mais um ano escolhendo você, todos os dias.",
  "Cada ano ao seu lado deixa tudo mais bonito.",
  "Mais risadas, mais abraços e o mesmo amor — só que maior.",
  "A gente cresce junto, e o amor cresce com a gente.",
];

function montarLinhaDoTempo(hoje = new Date()) {
  const inicio = dataInicioNamoro;
  const itens = [
    {
      title: "O começo de nós dois",
      date: `${meses[inicio.getMonth()]} de ${inicio.getFullYear()}`,
      description: "O dia em que tudo ficou mais bonito e começou a nossa história.",
    },
  ];

  for (let ano = 1; ; ano += 1) {
    const aniversario = new Date(inicio.getFullYear() + ano, inicio.getMonth(), inicio.getDate());
    if (aniversario > hoje) break;
    itens.push({
      title: ano === 1 ? "Nosso primeiro ano" : `${ano} anos juntos`,
      date: `${meses[aniversario.getMonth()]} de ${aniversario.getFullYear()}`,
      description: frases[(ano - 1) % frases.length],
    });
  }

  itens.push({
    title: "Hoje e sempre",
    date: "Agora",
    description: "Continuamos construindo nossos próximos capítulos, juntos.",
  });
  return itens;
}

const timeline = montarLinhaDoTempo();
export default timeline;
