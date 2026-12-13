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
    title: "Waiter APP",
    tagline: "Pedidos em tempo real entre o salão e a cozinha.",
    description:
      "Sistema para aproximar a equipe de atendimento da cozinha. Os garçons registram e acompanham pedidos pelo celular, enquanto a cozinha recebe as solicitações em tempo real. A comunicação mais direta ajuda a agilizar o serviço e reduzir erros durante o atendimento.",
    link: "https://waiterapp.cloud/",
    image: "/projetos/logo.png",
    tecs: ["TypeScript", "React", "Styled Components", "MongoDB", "Node.js", "Socket.io", "Express"],
    color: "bg-red-500",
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
