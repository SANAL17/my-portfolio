
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  GithubLogo,
  LinkedinLogo,
  Sparkle,
} from "@phosphor-icons/react";

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Groq AI",
  "Recharts",
];

const links = {
  demo: "https://smart-task-ai.netlify.app/",
  github: "https://github.com/SANAL17/smartTaskAI",
  linkedin: "https://lnkd.in/p/d8sMeXux",
};

export default function PersonalProject() {
  return (
    <section
      id="featured-project"
      className="relative w-full overflow-hidden py-24"
    >
      <div className=" mx-5">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="mb-4 inline-flex items-center gap-2
            rounded-full border border-gray-500/20
            bg-gray-500/10 px-4 py-2 text-sm text-white">
            <Sparkle size={16} />
            Latest Project
          </span>

          <h2 className="text-3xl font-bold tracking-tight
            text-white sm:text-5xl uppercase">
            Things I've <span className="text">Built.</span>
          </h2>

          <p className="mt-4 max-w-xl text-gray-400">
            Turning ideas into practical digital experiences
            through modern technologies.
          </p>
        </motion.div>

        {/* Project card */}

        {/* Project card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="group relative overflow-hidden rounded-3xl
    border border-white/10 bg-white/[0.02]
    shadow-2xl shadow-purple-950/20
    transition-all duration-500 hover:border-white/20"
        >
          <div className="grid md:grid-cols-2">


            {/* Project image */}
            <div className="group/image relative min-h-[280px] overflow-hidden
  bg-[#0d0b18] md:min-h-[520px]">

              {/* Background glow */}
              <div className="absolute inset-0 bg-violet-600/10 blur-3xl" />

              {/* Dashboard image */}
              <motion.div
                initial={{ opacity: 0, scale: 1.05 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                <Image
                  src="/images/SmartTask-AI.png"
                  alt="SmartTask AI dashboard preview"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center
        transition-transform duration-700
        group-hover/image:scale-105"
                />
              </motion.div>

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t
    from-black/40 via-transparent to-black/10" />

              {/* Image label */}
              <span className="absolute left-6 top-6 z-20
    rounded-full border border-white/15
    bg-black/60 px-3 py-2 font-mono
    text-[9px] tracking-[0.2em] text-white/80
    backdrop-blur-md">
                SMARTTASK AI
              </span>
            </div>


            {/* Project information */}
            <div className="flex flex-col justify-center
      p-6 sm:p-8 lg:p-12">

              <div className="mb-5 flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse
          rounded-full bg-green-400" />
                <span className="text-xs font-medium
          uppercase tracking-widest text-gray-400">
                  Full Stack Development
                </span>
              </div>

              <h3 className="text-3xl font-bold text-white sm:text-4xl">
                SmartTask <span className="">AI</span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-gray-400">
                An AI-powered task management application built
                to simplify productivity and daily workflow.
                Manage tasks through an interactive Kanban board
                or list view, monitor performance with analytics,
                and get intelligent assistance through an
                integrated AI assistant.
              </p>

              {/* Technologies */}
              <div className="mt-7">
                <h4 className="mb-3 text-sm font-semibold text-white">
                  Technologies Used
                </h4>

                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech, index) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="rounded-lg border border-white/10
                bg-white/[0.04] px-3 py-1.5 text-xs
                text-gray-300 transition-colors
                hover:border-violet-500/50
                hover:bg-violet-500/10
                hover:text-violet-300"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2
            rounded-xl bg-violet-600 px-5 py-3
            text-sm font-semibold text-white
            transition-all hover:bg-violet-500
            hover:shadow-lg hover:shadow-violet-500/25"
                >
                  Live Demo
                  <ArrowUpRight size={18} />
                </a>

                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2
            rounded-xl border border-white/10
            bg-white/5 px-4 py-3 text-sm text-gray-200
            transition-all hover:border-white/30
            hover:bg-white/10"
                >
                  <GithubLogo size={18} />
                  GitHub
                </a>

                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2
            rounded-xl border border-white/10
            bg-white/5 px-4 py-3 text-sm text-gray-200
            transition-all hover:border-blue-500/40
            hover:bg-blue-500/10"
                >
                  <LinkedinLogo size={18} />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
