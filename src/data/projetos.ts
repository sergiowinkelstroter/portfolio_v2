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
    title: "Finanças para Casais",
    tagline: "Finanças do casal, com clareza e planejamento.",
    description:
      "O aplicativo organiza as finanças de duas pessoas em um só lugar. Ele reúne cartões, faturas, compras parceladas, entradas, saídas recorrentes e reserva financeira.\n\nAlém de acompanhar os gastos do mês, ajuda a antecipar compromissos e projetar o saldo futuro, incluindo estimativas ajustáveis de despesas variáveis. Assim, fica mais fácil entender para onde o dinheiro vai e planejar os próximos meses.",
    highlights: [
      "Acompanhamento de faturas e parcelas por mês.",
      "Controle de entradas, saídas e despesas recorrentes.",
      "Análises por categoria e acerto entre o casal.",
      "Projeções financeiras com estimativas editáveis.",
      "Gestão de metas e evolução da reserva.",
    ],
    link: "https://finan-sh.vercel.app/",
    image: "/projetos/financas-casal.svg",
    tecs: ["Next.js", "TypeScript", "React", "Drizzle ORM", "PostgreSQL"],
    color: "bg-[#112b4a]",
  },
  {
    title: "SW Health",
    tagline: "Agenda, prontuário e financeiro para equipes clínicas.",
    description:
      "Adaptei o sistema de código aberto Pulso para criar o SW Health. Redesenhei o painel para destacar os atendimentos do dia e as pendências da equipe. No celular, reorganizei os filtros da agenda e o extrato financeiro.",
    highlights: [
      "Navegação por teclado entre as abas do prontuário.",
      "Portais de confirmação, pré-triagem e propostas com acesso por link.",
      "Testes automatizados de interface e restauração de backups criptografados.",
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
      "Desenvolvi um jogo de aventura para o navegador com controles por toque. O jogador começa defendendo uma vila e precisa conquistar 12 territórios até chegar à cidadela. Na arena, uma defesa no momento certo abre espaço para um contra-ataque.",
    highlights: [
      "Mapa interativo com 10 missões principais e 10 aventuras opcionais.",
      "Controles para mover o herói, encadear ataques e desviar de golpes.",
      "Melhorias no castelo e recrutamento de tropas.",
      "Modo offline e sincronização do progresso entre dispositivos.",
    ],
    link: "https://reinos-eldara.vercel.app/",
    image: "/projetos/aventura.jpg",
    tecs: ["TypeScript", "Vite", "SVG", "Web Audio API", "Vercel Blob"],
    color: "bg-[#162b42]",
  },
];
