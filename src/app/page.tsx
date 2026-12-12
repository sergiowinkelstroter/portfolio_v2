import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Plus,
} from "lucide-react";
import { skills } from "@/data/skills";
import { projetos } from "@/data/projetos";
import { TrajectoryTimeline } from "@/components/TrajectoryTimeline";
import "./portfolio.css";

const github = "https://github.com/sergiowinkelstroter";
const linkedin = "https://www.linkedin.com/in/sergio-winkelstroter/";
const email = "mailto:winksousa0@gmail.com";

function Social() {
  return (
    <div className="social">
      <a href={github} aria-label="GitHub">
        <Github size={20} />
      </a>
      <a href={linkedin} aria-label="LinkedIn">
        <Linkedin size={20} />
      </a>
      <a href={email} aria-label="Email">
        <Mail size={21} />
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <main className="portfolio" id="top">
      <div className="wrap">
        <section className="hero">
          <div className="intro">
            <p className="kicker">
              <i /> Desenvolvedor full-stack
            </p>
            <h1>
              Sergio
              <br />
              Winkelstroter<span>.</span>
            </h1>
            <p className="lead">
              Crio aplicações web e automatizo processos, da interface ao banco
              de dados. Hoje, desenvolvo sistemas para cartórios na Sysga.
            </p>
            <div className="actions">
              <a className="pill solid" href="#projetos">
                Ver projetos <ArrowDown size={18} />
              </a>
              <a
                className="pill"
                href="/cv.pdf"
                download="Sergio-Winkelstroter.pdf"
              >
                Baixar currículo <Download size={17} />
              </a>
            </div>
            <div className="meta">
              <Social />
              <span>
                <MapPin size={15} /> Açailândia, MA
              </span>
            </div>
          </div>
          <div className="art" aria-hidden="true">
            <Image
              src="/orbita.webp"
              alt=""
              priority
              unoptimized
              width={876}
              height={916}
            />
          </div>
        </section>

        <section id="projetos" className="block-section">
          <div className="heading">
            <h2>
              Projetos selecionados<span>.</span>
            </h2>
            <a href={github}>
              Mais no GitHub <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="works">
            {projetos.map((project) => (
              <article
                className={
                  project.image === "/projetos/logo.png" ? "waiter" : undefined
                }
                key={project.title}
              >
                <a
                  href={project.link}
                  className="cover"
                  aria-label={"Visitar " + project.title}
                >
                  <Image src={project.image} width={720} height={480} alt="" />
                </a>
                <h3>
                  <a href={project.link}>
                    {project.title} <ArrowUpRight />
                  </a>
                </h3>
                <p>{project.tagline || project.description}</p>
                <details>
                  <summary>
                    Detalhes do projeto <Plus size={18} />
                  </summary>
                  <p>{project.description}</p>
                  <ul>
                    {project.highlights?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="tags">
                    {project.tecs.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <a href={project.link}>
                    Visitar projeto <ArrowUpRight size={17} />
                  </a>
                </details>
              </article>
            ))}
          </div>
        </section>

        <section className="block-section split" id="sobre-mim">
          <h2>
            Sobre mim<span>.</span>
          </h2>
          <div>
            <p className="bio">
              Sou formado em Sistemas para Internet. Comecei criando aplicações
              para pequenos negócios e hoje trabalho na Sysga, em Açailândia, no
              Maranhão.
            </p>
            <p>
              Na Sysga, desenvolvo serviços para cartórios e ferramentas
              internas que automatizam tarefas da equipe. Trabalho
              principalmente com Node.js, TypeScript, Next.js e PostgreSQL.
            </p>
            <p>
              Também estudo arquitetura de software, segurança da informação e
              inteligência artificial.
            </p>
          </div>
        </section>

        <section className="block-section split" id="skills">
          <h2>
            Habilidades<span>.</span>
          </h2>
          <div>
            {skills.map((group) => (
              <div className="stack" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tags">
                  {group.items.map(({ title, icon: Icon }) => (
                    <span key={title}>
                      <Icon />
                      {title}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="block-section split" id="experiencia">
          <h2>
            Experiência<span>.</span>
          </h2>
          <TrajectoryTimeline />
        </section>

        <section className="block-section" id="contatos">
          <h2>
            Vamos conversar<span>?</span>
          </h2>
          <div className="actions">
            <a className="pill solid" href={email}>
              <Mail size={18} /> winksousa0@gmail.com
            </a>
            <a className="pill" href="https://wa.me/5599991529825">
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>
        </section>
        <footer>
          <small>© {new Date().getFullYear()} Sergio Winkelstroter</small>
          <Social />
          <a href="#top">
            Voltar ao início <ArrowUp size={16} />
          </a>
        </footer>
      </div>
    </main>
  );
}
