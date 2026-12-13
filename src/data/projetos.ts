export interface Projeto {
  title: string;
  tagline?: string;
  description: string;
  highlights?: string[];
  link: string;
  image: string;
  tecs: string[];
  color: string;
}

export const projetos: Projeto[] = [
  {
    title: "SW Adv",
    tagline: "Gestão de processos, prazos e intimações para escritórios de advocacia.",
    description:
      "No SW Adv, a equipe do escritório começa o dia pelo Radar. O painel reúne os prazos que vencem hoje, as intimações e os últimos andamentos dos processos para que os advogados possam decidir quais casos exigem atenção imediata.",
    highlights: [
      "Filtro para localizar processos com prazos em aberto.",
      "Agenda de compromissos em lista ou por semana.",
      "Extrato mensal com entradas, saídas e saldo do escritório.",
    ],
    link: "/projetos/sw-adv",
    image: "/projetos/sw-adv-login.png",
    tecs: ["React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    color: "bg-[#191715]",
  },
  {
    title: "SW Health",
    tagline: "Agenda, prontuário e gestão financeira para clínicas.",
    description:
      "O SW Health reúne a recepção e a equipe clínica em torno da agenda do dia. A recepção acompanha as chegadas e os pagamentos, enquanto os profissionais consultam o prontuário de cada paciente e registram o atendimento.",
    highlights: [
      "Agenda com filtros por data e profissional.",
      "Links para o paciente confirmar a consulta, preencher a pré-triagem e consultar propostas.",
      "Resumo do dia com atendimentos, pendências e indicadores financeiros.",
    ],
    link: "/projetos/sw-health",
    image: "/projetos/sw-health-resumo.png",
    tecs: ["React", "TypeScript", "Node.js", "Express", "SQLite", "Playwright"],
    color: "bg-[#211c18]",
  },
  {
    title: "Jogo de aventura 2D",
    tagline: "Missões, combates em tempo real e conquista de territórios pelo celular.",
    description:
      "Nesta aventura para navegador, o jogador defende uma vila e conquista 12 territórios até chegar à cidadela. Na arena, uma defesa no momento certo abre espaço para um contra-ataque.",
    highlights: [
      "Mapa interativo com 10 missões principais e 10 aventuras opcionais.",
      "Controles por toque para mover o herói, encadear ataques e desviar de golpes.",
      "Melhorias no castelo e recrutamento de tropas.",
      "Modo offline e sincronização do progresso entre dispositivos.",
    ],
    link: "https://reinos-eldara.vercel.app/",
    image: "/projetos/aventura.jpg",
    tecs: ["TypeScript", "Vite", "SVG", "Web Audio API", "Vercel Blob"],
    color: "bg-[#162b42]",
  },
];
