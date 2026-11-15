import { PageContainer } from "@/components/PageContainer";
import { SectionContainer } from "@/components/SectionContainer";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { skills } from "@/data/skills";
import { projetos } from "@/data/projetos";
import { TrajectoryTimeline } from "@/components/TrajectoryTimeline";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import Image from "next/image";

const eyebrow = "font-mono text-[11px] uppercase tracking-[.2em] text-primary";
const title = "font-display text-3xl tracking-tight text-foreground md:text-4xl";

export default function Home() {
  const frontEnd = skills.find((group) => group.title === "Front-end");
  const backEnd = skills.find((group) => group.title === "Back-end");

  return (
    <PageContainer>
      <SectionContainer id="top">
        <div className="flex min-h-[calc(88vh-3.5rem)] flex-col justify-center py-20 md:min-h-[88vh]">
          <div className="max-w-5xl">
            <p className={eyebrow} data-hero-reveal>Desenvolvedor full-stack <span className="px-2 text-foreground/30">/</span> Açailândia, MA</p>
            <h1 className="font-display mt-7 max-w-4xl text-6xl leading-[.98] tracking-[-.055em] text-foreground sm:text-7xl lg:text-[7.5rem]" data-hero-reveal>
              Olá, eu sou <span className="text-primary">Sergio.</span>
            </h1>
            <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <p className="max-w-2xl text-lg leading-relaxed text-foreground/65 md:text-xl" data-hero-reveal>
                Transformo problemas do dia a dia em software claro, confiável e feito para durar.
              </p>
              <a href="#projetos" className="group inline-flex items-center gap-3 self-start border-b border-primary/40 pb-2 text-sm font-medium text-primary transition-smooth hover:border-primary md:self-end">
                Conheça meu trabalho <ArrowDown size={16} className="transition-transform group-hover:translate-y-1" />
              </a>
            </div>
          </div>
          <div className="mt-16 flex items-center gap-5 border-t border-foreground/15 pt-5 text-xs text-foreground/50" data-hero-reveal>
            <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#237a55]" /> Atualmente na Sysga</span>
            <span className="h-4 border-l border-foreground/20" />
            <a href="mailto:winksousa0@gmail.com" className="underline decoration-foreground/25 underline-offset-4 hover:text-primary">Disponível para conversar</a>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer id="sobre-mim" items="a">
        <div className="grid gap-10 border-t border-foreground/15 py-16 md:grid-cols-[.7fr_1.3fr] md:py-24">
          <div><p className={eyebrow}>01 / Sobre</p><h2 className={`${title} mt-4`}>Código com propósito.</h2></div>
          <div className="max-w-2xl space-y-5 text-base leading-relaxed text-foreground/70">
            <p>Sou formado em Sistemas para Internet e trabalho como Desenvolvedor Full-Stack na Sysga — Soluções em Tecnologia. No dia a dia, construo serviços e automações para cartórios e ferramentas internas que tornam processos mais simples e eficientes.</p>
            <p>Trabalho principalmente com Node.js, TypeScript, Next.js e PostgreSQL. Tenho interesse em arquitetura de software, segurança da informação e inteligência artificial.</p>
            <a href="/cv.pdf" download="CV.pdf" className="inline-flex items-center gap-2 border-b border-primary/40 pb-1 text-sm font-medium text-primary hover:border-primary">Baixar currículo <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer id="skills" items="a">
        <div className="border-t border-foreground/15 py-16 md:py-24">
          <p className={eyebrow}>02 / Ferramentas</p>
          <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end"><h2 className={title}>Tecnologias que uso.</h2><p className="max-w-sm text-sm leading-relaxed text-foreground/55">Uma seleção do que utilizo para tirar produtos do papel e mantê-los funcionando.</p></div>
          <Tabs defaultValue="front-end" className="mt-9">
            <TabsList className="h-auto gap-5 rounded-none border-b border-foreground/15 bg-transparent p-0">
              <TabsTrigger value="front-end" className="rounded-none border-b-2 border-transparent px-0 pb-3 text-sm text-foreground/50 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary">Front-end</TabsTrigger>
              <TabsTrigger value="back-end" className="rounded-none border-b-2 border-transparent px-0 pb-3 text-sm text-foreground/50 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary">Back-end</TabsTrigger>
            </TabsList>
            {[["front-end", frontEnd], ["back-end", backEnd]].map(([value, group]) => (
              <TabsContent key={String(value)} value={String(value)} className="pt-6">
                <div className="grid grid-cols-2 gap-px border border-foreground/10 bg-foreground/10 sm:grid-cols-3 lg:grid-cols-4">
                  {group && typeof group === "object" && "items" in group && group.items.map((skill) => <div key={skill.title} className="flex items-center gap-3 bg-[hsl(var(--background))] px-4 py-5 text-sm"><skill.icon className="h-5 w-5 text-primary" /><span>{skill.title}</span></div>)}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </SectionContainer>

      <SectionContainer id="projetos" items="a">
        <div className="border-t border-foreground/15 py-16 md:py-24">
          <p className={eyebrow}>03 / Seleção</p>
          <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end"><h2 className={title}>Projetos em produção.</h2><a href="https://github.com/sergiowinkelstroter" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">Mais no GitHub <ArrowUpRight size={15} /></a></div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2" data-project-list>
            {projetos.map((project, index) => <Card key={project.title} data-project-card className="group overflow-hidden rounded-none border-foreground/15 bg-[hsl(var(--card))] shadow-none">
                <div className={`relative flex aspect-[1.45] items-center justify-center overflow-hidden border-b border-foreground/10 ${project.color}`}>
                  <Image alt={project.title} src={project.image} width={420} height={300} className="h-full w-full object-contain p-7" />
                  <span className="absolute left-4 top-4 font-mono text-[10px] text-white/70">0{index + 1}</span>
                </div>
                <CardContent className="p-5">
                  <h3 className="font-display text-2xl">{project.title}</h3>
                  {project.tagline && <p className="mt-2 text-sm font-medium text-primary">{project.tagline}</p>}
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-foreground/65">{project.description}</p>
                  {project.highlights && <ul className="mt-4 space-y-2 border-l border-primary/25 pl-4 text-sm leading-relaxed text-foreground/65">
                    {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>}
                  <div className="mt-5 flex flex-wrap gap-2">{project.tecs.slice(0, 4).map((tech) => <span key={tech} className="border border-foreground/10 px-2 py-1 font-mono text-[9px] uppercase tracking-wide text-foreground/55">{tech}</span>)}</div>
                </CardContent>
            </Card>)}
          </div>
        </div>
      </SectionContainer>

      <SectionContainer id="experiencia" items="a">
        <div className="grid gap-10 border-t border-foreground/15 py-16 md:grid-cols-[.7fr_1.3fr] md:py-24">
          <div><p className={eyebrow}>04 / Trajetória</p><h2 className={`${title} mt-4`}>Experiência.</h2></div>
          <TrajectoryTimeline />
        </div>
      </SectionContainer>

      <SectionContainer id="contatos">
        <div className="relative overflow-hidden border-t border-foreground/15 py-16 md:py-24">
          <p className={eyebrow}>05 / Próximo passo</p>
          <h2 className="font-display mt-5 max-w-3xl text-5xl leading-[1.03] tracking-tight md:text-7xl">Tem um desafio interessante? <span className="text-primary">Vamos conversar.</span></h2>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="mailto:winksousa0@gmail.com" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-white transition-smooth hover:bg-primary/90"><Mail size={16} /> Escrever um email <ArrowUpRight size={15} /></a>
            <a href="https://wa.me/5599991529825" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-foreground/20 px-5 py-3 text-sm font-medium text-foreground/70 transition-smooth hover:border-primary hover:text-primary"><MessageCircle size={17} /> WhatsApp <span className="text-xs">(99) 99152-9825</span></a>
            <a href="https://github.com/sergiowinkelstroter" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-primary"><Github size={17} /> GitHub</a>
            <a href="https://www.linkedin.com/in/sergio-winkelstroter/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-primary"><Linkedin size={17} /> LinkedIn</a>
          </div>
          <footer className="mt-20 flex flex-col justify-between gap-3 border-t border-foreground/15 pt-5 text-xs text-foreground/45 sm:flex-row"><span>Sergio Winkelstroter © {new Date().getFullYear()}</span><span>Feito com cuidado em Açailândia, MA.</span></footer>
        </div>
      </SectionContainer>
    </PageContainer>
  );
}
