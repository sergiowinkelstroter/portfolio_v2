import { FaHtml5, FaNodeJs } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { FaJs } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { RiNextjsFill } from "react-icons/ri";
import {
  SiExpress,
  SiFastify,
  SiNginx,
  SiTypescript,
} from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiPrisma } from "react-icons/si";
import { FaDocker } from "react-icons/fa";
import { SiPostgresql } from "react-icons/si";

export const skills = [
  {
    title: "Front-end",
    items: [
      {
        title: "HTML",
        icon: FaHtml5,
      },
      {
        title: "CSS",
        icon: FaCss3Alt,
      },
      {
        title: "JavaScript",
        icon: FaJs,
      },
      {
        title: "TypeScript",
        icon: SiTypescript,
      },
      {
        title: "React",
        icon: FaReact,
      },
      {
        title: "Next.js",
        icon: RiNextjsFill,
      },
      {
        title: "Tailwind",
        icon: RiTailwindCssFill,
      },
    ],
  },
  {
    title: "Back-end",
    items: [
      {
        title: "Node.js",
        icon: FaNodeJs,
      },
      {
        title: "Express",
        icon: SiExpress,
      },
      {
        title: "Fastify",
        icon: SiFastify,
      },
      {
        title: "Prisma",
        icon: SiPrisma,
      },
      {
        title: "Docker",
        icon: FaDocker,
      },
      {
        title: "PostgreSQL",
        icon: SiPostgresql,
      },
      {
        title: "Nginx",
        icon: SiNginx,
      },
    ],
  },
];
