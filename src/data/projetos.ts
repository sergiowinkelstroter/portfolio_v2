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
    tagline: "Prazos, processos e atendimento para escritórios de advocacia.",
    description:
      "Adaptei o sistema de código aberto Rito para criar o SW Adv. No painel Radar, a equipe acompanha os prazos do dia, as intimações e as movimentações dos processos. No celular, reorganizei as informações para que o advogado possa consultar um caso sem percorrer uma tabela na horizontal.",
    highlights: [
      "Filtro de processos com prazos abertos e ordenação por número ou quantidade de prazos.",
      "Agenda em lista no celular, com opção de voltar à semana.",
      "Extrato mensal com entradas, saídas e saldo abaixo do gráfico financeiro.",
    ],
    link: "/projetos/sw-adv",
    image: "/projetos/sw-adv-login.png",
    tecs: ["React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    color: "bg-[#191715]",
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
