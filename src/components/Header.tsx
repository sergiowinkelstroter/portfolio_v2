"use client";

import Link from "next/link";
import { Github, Home, Linkedin, Mail, Menu, UserRound, Wrench, BriefcaseBusiness, MessageCircle } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "./ui/sheet";
import { Button } from "./ui/button";

const sections = [
  { id: "top", label: "Início", icon: Home },
  { id: "sobre-mim", label: "Sobre mim", icon: UserRound },
  { id: "skills", label: "Habilidades", icon: Wrench },
  { id: "projetos", label: "Projetos", icon: BriefcaseBusiness },
  { id: "experiencia", label: "Experiência", icon: BriefcaseBusiness },
  { id: "contatos", label: "Contato", icon: Mail },
];

const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
  <nav className="flex flex-col gap-1">
    {sections.map(({ id, label, icon: Icon }, index) => (
      <Link key={id} href={`/#${id}`} className="group flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-foreground/65 transition-smooth hover:bg-foreground/[.04] hover:text-primary">
        <span className="w-5 font-mono text-[10px] text-foreground/35">0{index + 1}</span>
        <Icon className="h-4 w-4 opacity-70 group-hover:opacity-100" />
        <span>{label}</span>
      </Link>
    ))}
    {mobile && <div className="mt-5 flex gap-5 border-t border-foreground/10 px-3 pt-5">
      <a href="https://github.com/sergiowinkelstroter" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-foreground/55 hover:text-primary"><Github size={17} /></a>
      <a href="https://www.linkedin.com/in/sergio-winkelstroter/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-foreground/55 hover:text-primary"><Linkedin size={17} /></a>
      <a href="https://wa.me/5599991529825" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="text-foreground/55 hover:text-primary"><MessageCircle size={17} /></a>
    </div>}
  </nav>
);

export const Header = () => (
  <>
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-foreground/10 bg-[hsl(var(--background))]/95 px-6 py-8 backdrop-blur sm:flex">
      <Link href="/#top" className="mb-16 block" aria-label="Sergio Winkelstroter, início">
        <span className="font-display text-3xl tracking-tight">Sergio W<span className="text-primary">.</span></span>
        <span className="mt-1 block text-[10px] uppercase tracking-[.18em] text-foreground/45">Desenvolvedor full-stack</span>
      </Link>
      <p className="mb-3 px-3 font-mono text-[10px] uppercase tracking-[.18em] text-foreground/35">Navegação</p>
      <NavLinks />
      <div className="mt-auto border-t border-foreground/10 pt-5">
        <p className="mb-4 text-xs leading-relaxed text-foreground/50">Construindo produtos digitais úteis, da interface ao banco de dados.</p>
        <div className="flex gap-5">
          <a target="_blank" rel="noreferrer" href="https://github.com/sergiowinkelstroter" className="text-foreground/55 transition-smooth hover:text-primary" aria-label="GitHub"><Github size={17} /></a>
          <a target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/sergio-winkelstroter/" className="text-foreground/55 transition-smooth hover:text-primary" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a target="_blank" rel="noreferrer" href="https://wa.me/5599991529825" className="text-foreground/55 transition-smooth hover:text-primary" aria-label="WhatsApp"><MessageCircle size={17} /></a>
        </div>
      </div>
    </aside>
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-foreground/10 bg-[hsl(var(--background))]/95 px-5 backdrop-blur sm:hidden">
      <Link href="/#top" className="font-display text-2xl">Sergio W<span className="text-primary">.</span></Link>
      <Sheet>
        <SheetTrigger asChild><Button variant="ghost" size="icon" className="text-foreground"><Menu className="h-5 w-5" /><span className="sr-only">Abrir menu</span></Button></SheetTrigger>
        <SheetContent side="right" className="w-[290px] border-foreground/10 bg-[hsl(var(--background))] pt-12">
          <NavLinks mobile />
        </SheetContent>
      </Sheet>
    </header>
  </>
);
