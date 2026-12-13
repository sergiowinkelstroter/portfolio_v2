import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projetos } from "@/data/projetos";

export const metadata = {
  title: "SW Adv | Sergio Winkelstroter",
  description: "Redesign de um sistema jurídico com foco na consulta de prazos e processos pelo celular.",
};

export default function SwHealth() {
  const project = projetos.find((item) => item.link === "/projetos/sw-adv")!;

  return (
    <main className="portfolio">
      <div className="wrap py-10 md:py-16">
        <a href="/#projetos" className="inline-flex items-center gap-2 text-sm text-[#d6d0c9]">
          <ArrowLeft size={16} /> Voltar aos projetos
        </a>
        <header className="my-10 flex items-center justify-between gap-4 md:my-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#ff874b]">
              Estudo de caso · Gestão jurídica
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
          <a href="/projetos/sw-adv-radar.png" aria-label="Ampliar imagem do painel">
            <Image src="/projetos/sw-adv-radar.png" alt="Radar do escritório com prazos de hoje, intimações e últimos andamentos" width={1440} height={920} priority unoptimized className="w-full rounded-2xl border border-white/15" />
          </a>
          <figcaption className="mt-3 text-sm text-[#bdb9b2]">
            Radar do SW Adv em tema escuro. As telas usam dados fictícios.
          </figcaption>
        </figure>
        <section className="my-14 grid items-center gap-10 border-y border-white/15 py-14 md:grid-cols-[1fr_300px]">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
              Um processo por cartão<span>.</span>
            </h2>
            <p className="my-6 text-lg leading-relaxed text-[#d6d0c9]">
              Na tabela original, o número do processo ocupava quase toda a largura do celular. Para descobrir o último andamento, era preciso rolar para o lado e perder o número de vista. Reuni o cliente, o andamento, os prazos e o responsável no mesmo cartão.
            </p>
            <ul className="space-y-3 text-[#d6d0c9]">
              {project.highlights?.map((item) => (
                <li key={item} className="border-l-2 border-[#ff874b] pl-4">{item}</li>
              ))}
            </ul>
          </div>
          <Image src="/projetos/sw-adv-processos.png" alt="Lista de processos no celular com o filtro Com prazo ativo" width={390} height={920} className="mx-auto w-64 rounded-2xl" unoptimized />
        </section>
        <ul className="mb-8 flex flex-wrap gap-2">
          {project.tecs.map((tech) => <li key={tech} className="rounded-full border border-white/20 px-4 py-2 text-sm">{tech}</li>)}
        </ul>
        <a href="https://github.com/matheusmongarde/rito" className="inline-flex items-center gap-2 text-[#ff874b]">
          Projeto original Rito · Licença MIT <ArrowUpRight size={16} />
        </a>
      </div>
    </main>
  );
}
