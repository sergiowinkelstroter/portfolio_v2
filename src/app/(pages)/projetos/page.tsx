import { NavigationViewer } from "@/components/NavigationViewer";
import { PageContainer } from "@/components/PageContainer";
import { SectionContainer } from "@/components/SectionContainer";
import { Card, CardContent } from "@/components/ui/card";
import { projetos } from "@/data/projetos";
import Image from "next/image";

export type { Projeto } from "@/data/projetos";

export default function Projetos() {
  return (
    <PageContainer>
      <div className="px-5 pt-6 sm:px-10 lg:px-16">
        <NavigationViewer data={[{ prefix: "Projetos", href: "/projetos" }]} />
      </div>
      <SectionContainer>
        <div className="w-full border-t border-foreground/15 py-10">
          <p className="font-mono text-[11px] uppercase tracking-[.2em] text-primary">Projetos selecionados</p>
          <h1 className="font-display mt-3 text-4xl tracking-tight text-foreground md:text-5xl">Projetos em destaque.</h1>
          <div className="mt-10 grid w-full grid-cols-1 gap-6 lg:grid-cols-2" data-project-list>
            {projetos.map((project, index) => (
              <Card key={project.title} data-project-card className="overflow-hidden rounded-none border-foreground/15 bg-[hsl(var(--card))] shadow-none">
                <div className={`relative flex aspect-[1.8] items-center justify-center overflow-hidden border-b border-foreground/10 ${project.color}`}>
                  <Image alt={`Identidade visual de ${project.title}`} src={project.image} width={720} height={480} className="h-full w-full object-contain p-6" />
                  <span className="absolute left-4 top-4 font-mono text-[10px] text-white/70">0{index + 1}</span>
                </div>
                <CardContent className="p-6 md:p-8">
                  <h2 className="font-display text-3xl"><a className="hover:underline" href={project.link}>{project.title} ↗</a></h2>
                  {project.tagline && <p className="mt-2 text-sm font-medium text-primary">{project.tagline}</p>}
                  <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-foreground/65">{project.description}</p>
                  {project.highlights && <ul className="mt-4 space-y-2 border-l border-primary/25 pl-4 text-sm leading-relaxed text-foreground/65">
                    {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>}
                  <div className="mt-6 flex flex-wrap gap-2">{project.tecs.map((tech) => <span key={tech} className="border border-foreground/10 px-2 py-1 font-mono text-[9px] uppercase tracking-wide text-foreground/55">{tech}</span>)}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </SectionContainer>
    </PageContainer>
  );
}
