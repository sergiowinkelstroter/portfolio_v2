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
    title: "Kleonnes Contabilidade",
    tagline: "Contabilidade e BPO financeiro para pequenas empresas.",
    description:
      "Site institucional para apresentar os serviços contábeis e de gestão financeira de Francisco Cleones, contador e especialista em auditoria e controladoria. O site destaca a proposta de assumir a burocracia para que os clientes possam focar no crescimento dos seus negócios.",
    highlights: [
      "Contabilidade, impostos, folha de pagamento e conformidade fiscal.",
      "Abertura e gestão contábil para MEI e declaração de IRPF.",
      "BPO financeiro com contas a pagar, conciliação e auditoria de cartões.",
      "Fluxo de caixa e planejamento financeiro para empresas.",
      "Contato por WhatsApp e email, com atendimento em Açailândia e remoto.",
    ],
    link: "https://kleonnescontabilidade.com.br/",
    image: "/projetos/kleonnes.svg",
    tecs: ["Next.js", "React", "Tailwind CSS"],
    color: "bg-[#dceeff]",
  },
];
