"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["top", "Início"],
  ["projetos", "Projetos"],
  ["sobre-mim", "Sobre"],
  ["skills", "Habilidades"],
  ["experiencia", "Experiência"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="mast"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          document.getElementById("toggle")?.focus();
        }
      }}
    >
      <div className="wrap bar">
        <a
          href="/#top"
          className="mark"
          aria-label="Sergio Winkelstroter, início"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/mascote-sw.webp"
            alt=""
            width={56}
            height={56}
            unoptimized
          />
        </a>
        <button
          id="toggle"
          aria-controls="navigation"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Principal" data-open={open}>
          {links.map(([id, title]) => (
            <a key={id} href={"/#" + id} onClick={() => setOpen(false)}>
              {title}
            </a>
          ))}
        </nav>
        <a className="pill" href="/#contatos" onClick={() => setOpen(false)}>
          Vamos conversar <ArrowUpRight size={17} />
        </a>
      </div>
    </header>
  );
}
