import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projetos } from "@/data/projetos";

export const metadata = {
  title: "SW Health | Sergio Winkelstroter",
  description: "Redesign de um sistema de gestão clínica, da agenda ao prontuário.",
};

export default function SwHealth() {
  const project = projetos.find((item) => item.link === "/projetos/sw-health")!;

  return (
    <main className="portfolio">
      <div className="wrap py-10 md:py-16">
        <a href="/#projetos" className="inline-flex items-center gap-2 text-sm text-[#d6d0c9]">
          <ArrowLeft size={16} /> Voltar aos projetos
        </a>
        <header className="my-10 flex items-center justify-between gap-4 md:my-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#ff874b]">
              Estudo de caso · Gestão clínica
            </p>
            <h1 className="my-4 text-5xl font-semibold tracking-tighter md:text-8xl">
              {project.title}<span>.</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-[#d6d0c9]">
              {project.description}
            </p>
          </div>
          <Image src="/mascote-sw.webp" alt="" width={180} height={180} className="hidden md:block" unoptimized />
        </header>
        <figure>
          <a href={project.image} aria-label="Ampliar imagem do painel">
            <Image src={project.image} alt="Resumo do dia com indicadores financeiros, agenda e pendências da equipe" width={1440} height={950} priority unoptimized className="w-full rounded-2xl border border-white/15" />
          </a>
          <figcaption className="mt-3 text-sm text-[#bdb9b2]">
            Painel do SW Health em versão beta. As telas usam dados fictícios.
          </figcaption>
        </figure>
        <section className="my-14 grid items-center gap-10 border-y border-white/15 py-14 md:grid-cols-[1fr_300px]">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
              A agenda na palma da mão<span>.</span>
            </h2>
            <p className="my-6 text-lg leading-relaxed text-[#d6d0c9]">
              Na tela pequena, a data e os filtros disputavam espaço. Separei os controles em linhas e mantive as ações de chegada, falta e pagamento junto de cada atendimento. Assim, a recepção consegue atualizar a fila sem perder de vista o paciente selecionado.
            </p>
            <ul className="space-y-3 text-[#d6d0c9]">
              {project.highlights?.map((item) => (
                <li key={item} className="border-l-2 border-[#ff874b] pl-4">{item}</li>
              ))}
            </ul>
          </div>
          <Image src="/projetos/sw-health-agenda.png" alt="Agenda mobile com filtros por profissional e ações de atendimento" width={390} height={950} className="mx-auto w-64 rounded-2xl" unoptimized />
        </section>
        <ul className="mb-8 flex flex-wrap gap-2">
          {project.tecs.map((tech) => <li key={tech} className="rounded-full border border-white/20 px-4 py-2 text-sm">{tech}</li>)}
        </ul>
        <a href="https://github.com/matheusmongarde/pulse" className="inline-flex items-center gap-2 text-[#ff874b]">
          Projeto original Pulso · Licença MIT <ArrowUpRight size={16} />
        </a>
      </div>
    </main>
  );
}
