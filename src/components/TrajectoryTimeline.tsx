"use client";

const milestones = [
  {
    date: "2022 — 2024",
    role: "Formação em Sistemas para Internet",
    place: "Estudos e graduação",
    description:
      "Construí minha base em programação e desenvolvimento web, estudando tanto a criação de interfaces quanto a estrutura por trás das aplicações.",
    index: "01",
  },
  {
    date: "2024",
    role: "Desenvolvedor freelancer",
    place: "Projetos independentes",
    description:
      "Desenvolvi aplicações web para pequenos negócios, participando de cada etapa, das conversas iniciais e interfaces até o backend e a publicação.",
    index: "02",
  },
  {
    date: "2025 — atual",
    role: "Desenvolvedor Full-Stack",
    place: "Sysga — Soluções em Tecnologia",
    description:
      "Trabalho em sistemas para cartórios e soluções internas, com foco em código de qualidade e ferramentas que simplificam processos reais.",
    index: "03",
  },
];

export function TrajectoryTimeline() {
  return (
    <ol
      data-trajectory
      className="trajectory-timeline relative mt-8 divide-y divide-foreground/15 border-y border-foreground/15"
      aria-label="Minha trajetória profissional"
    >
      <span className="trajectory-track" aria-hidden="true" />
      {milestones.map((milestone) => (
        <li
          key={milestone.index}
          data-trajectory-item
          className="trajectory-milestone relative grid gap-2 py-7 pl-8 sm:grid-cols-[140px_1fr] sm:gap-6 sm:py-8 sm:pl-0"
        >
          <span className="trajectory-marker" aria-hidden="true" />
          <p className="font-mono text-xs text-foreground/45">{milestone.date}</p>
          <div>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="font-medium">{milestone.role}</h3>
              <span className="font-mono text-[10px] text-foreground/35">/{milestone.index}</span>
            </div>
            <p className="mt-1 text-sm text-primary">{milestone.place}</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/60">
              {milestone.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
