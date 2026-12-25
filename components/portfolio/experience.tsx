'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, CalendarDays, ChevronDown, MapPin } from 'lucide-react'
import { experiences } from '@/lib/portfolio-data'
import { RibbonBackground } from './RibbonBackground'
import PersonalProject from './PersonalProjects'

const EASE = [0.22, 1, 0.36, 1] as const

type Experience = (typeof experiences)[number]
type Project = NonNullable<Experience['projects']>[number]

/* ========================================
   PROJECT CARD
======================================== */

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const imageLeft = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="group/project grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.035] md:grid-cols-2"
    >
      {/* PROJECT IMAGE */}
      <div
        className={`relative min-h-[240px] overflow-hidden bg-[#0a0a0a] md:min-h-[340px] ${imageLeft ? 'md:order-1' : 'md:order-2'
          }`}
      >
        <Image
          src={project.image}
          alt={`${project.name} project preview`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          quality={75}
          className="transform-gpu object-cover transition-transform duration-700 group-hover/project:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

        {/* backdrop-blur removed: a solid translucent fill looks the same and is far cheaper */}
        <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/70 px-3 py-1.5 font-mono text-[9px] tracking-[0.2em] text-white/80">
          PROJECT / 0{index + 1}
        </span>
      </div>

      {/* PROJECT CONTENT */}
      <div
        className={`flex flex-col justify-center p-6 md:p-9 lg:p-12 ${imageLeft ? 'md:order-2' : 'md:order-1'
          }`}
      >
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-white/40" />
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
            {project.category}
          </p>
        </div>

        <h5 className="mt-5 max-w-md text-2xl font-bold leading-tight tracking-tight text-white md:text-3xl lg:text-4xl">
          {project.name}
        </h5>

        <p className="mt-5 max-w-lg text-sm leading-7 text-white/55 md:text-base">
          {project.description}
        </p>

        <div className="mt-7 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 font-mono text-[10px] text-white/60 transition-colors duration-300 hover:border-white/30 hover:text-white"
            >
              {tech}
            </span>
          ))}
        </div>
        {project.liveLinks?.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-2">
            {project.liveLinks.map((link) => (
              <a
                key={link}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 font-mono text-[10px] text-white/60 transition-all duration-300 hover:border-blue-400/40 hover:bg-blue-400/[0.08] hover:text-blue-300 hover:shadow-[0_0_15px_rgba(96,165,250,0.12)]"
              >
                <span>{new URL(link).hostname.replace("www.", "")}</span>
                <svg
                  className="h-3 w-3 opacity-50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M5 11L11 5M5 5h6v6" />
                </svg>
              </a>
            ))}
          </div>
        )}

        <div className="mt-8 flex items-center border-t border-white/10 pt-5">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
            Selected Work
          </span>
        </div>
      </div>
    </motion.div>
  )
}

/* ========================================
   EXPERIENCE CARD (owns its own expanded state)
======================================== */

function ExperienceCard({ exp, idx }: { exp: Experience; idx: number }) {
  const [expanded, setExpanded] = useState(false)

  const projects = exp.projects ?? []
  const visibleProjects = expanded ? projects : projects.slice(0, 1)

  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="relative"
    >
      {/* TIMELINE MARKER */}
      <span
        aria-hidden="true"
        className="absolute -left-8 top-8 flex size-6 items-center justify-center rounded-full border border-white/30 bg-black shadow-[0_0_20px_rgba(255,255,255,0.08)] md:-left-16 md:size-10"
      >
        <span className="size-2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
      </span>

      {/*
        Changes vs before:
        - backdrop-blur-md removed (biggest GPU cost)
        - big 80px shadow removed
        - transition-all -> transition-colors
      */}
      <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#080808]/85 p-5 transition-colors duration-300 hover:border-white/25 md:p-9">
        {/* Subtle card light: radial gradient instead of a 100px blur; only opacity changes on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-40 size-96 rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.07),transparent_65%)] opacity-60 transition-opacity duration-700 group-hover:opacity-100"
        />

        <div className="relative z-10">
          {/* COMPANY HEADER */}
          <header className="flex flex-col justify-between gap-6 border-b border-white/10 pb-7 md:flex-row md:items-start">
            <div className="flex items-start gap-4">
              <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white p-2 md:size-16">
                <Image
                  src={exp.logo}
                  alt={`${exp.company} logo`}
                  fill
                  sizes="64px"
                  className="object-contain p-2"
                />
              </div>

              <div>
                <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.25em] text-white/40">
                  EXPERIENCE / 0{idx + 1}
                </p>

                <h3 className="text-xl font-bold tracking-tight md:text-3xl">{exp.role}</h3>

                <a
                  href={exp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white"
                >
                  {exp.company}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            {/* META INFORMATION */}
            <div className="flex flex-wrap gap-2 md:flex-col md:items-end">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[10px] text-white/65">
                <CalendarDays className="size-3.5" />
                {exp.duration}
              </span>

              <span className="inline-flex items-center gap-2 px-2 py-1 text-xs text-white/40">
                <MapPin className="size-3.5" />
                {exp.location}
              </span>
            </div>
          </header>

          {/* RESPONSIBILITIES */}
          <section className="mt-8">
            <div className="mb-5 flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                ROLE &amp; CONTRIBUTIONS
              </p>

              <span className="font-mono text-[10px] text-white/25">
                0{exp.responsibilities.length} POINTS
              </span>
            </div>

            <ul className="grid gap-4">
              {exp.responsibilities.map((item) => (
                <li key={item} className="flex gap-4 text-sm leading-7 text-white/55">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-white/70" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* PROJECTS SHOWCASE */}
          {projects.length > 0 && (
            <section className="mt-10 border-t border-white/10 pt-8">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">
                    SELECTED WORK
                  </p>

                  <h4 className="mt-2 text-xl font-bold tracking-tight md:text-2xl">
                    Projects &amp; Contributions<span className="text-white/30">.</span>
                  </h4>
                </div>

                <span className="font-mono text-[10px] text-white/35">
                  {String(projects.length).padStart(2, '0')} PROJECTS
                </span>
              </div>

              <div className="flex flex-col gap-10 md:gap-14">
                {visibleProjects.map((project, projectIdx) => (
                  <ProjectCard key={project.name} project={project} index={projectIdx} />
                ))}
              </div>

              {projects.length > 1 && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    aria-expanded={expanded}
                    className="group flex cursor-pointer items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-7 py-3.5 text-xs font-medium text-white/60 transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
                  >
                    {expanded ? 'Show Less' : 'View All Projects'}

                    <ChevronDown
                      className={`size-4 transition-transform duration-300 ${expanded ? 'rotate-180' : 'group-hover:translate-y-1'
                        }`}
                    />
                  </button>
                </div>
              )}
            </section>
          )}

          {/* COMPANY TECHNOLOGIES */}
          <section className="mt-9 border-t border-white/10 pt-7">
            <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.25em] text-white/35">
              TECHNOLOGY STACK
            </p>

            <div className="flex flex-wrap gap-2">
              {exp.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] text-white/55 transition-colors duration-300 hover:border-white/40 hover:bg-white/5 hover:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </article>
    </motion.li>
  )
}

/* ========================================
   SECTION
======================================== */

export function ExperienceSection() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden bg-[#050505] px-5 py-28 text-white md:px-10"
    >
      {/* ANIMATED BACKGROUND (lazy, visibility-gated, memoized) */}
      <RibbonBackground />

      {/* CONTENT */}
      <div className="relative z-10 ">
        <motion.div
          className="mb-20 md:mb-28"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {/* HEADING: blur filter animation removed (very expensive on huge text) */}
          <motion.h2
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="bg-gradient-to-r from-white via-[#bdbdbd] to-[#555555] bg-clip-text text-[clamp(4rem,12vw,11rem)] font-black uppercase leading-[0.78] tracking-[-0.075em] text-transparent"
          >
            THE JOURNEY.
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
            className="mt-12 flex flex-col justify-between gap-6 border-t border-white/20 pt-6 md:flex-row md:items-end"
          >
            <p className="max-w-xl text-sm uppercase leading-7 tracking-wider text-white/55 md:text-base">
              Building products. Solving problems. Shipping solutions that make a difference.
            </p>

            <span className="font-mono text-[10px] tracking-[0.2em] text-white/40">
              03+ YEARS / DEVELOPMENT
            </span>
          </motion.div>
        </motion.div>

        <ol ref={ref} className="relative flex flex-col gap-16 pl-8 md:pl-16">
          {/* TIMELINE LINE */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[11px] top-4 w-px bg-white/10 md:left-[19px]"
          >
            <motion.div
              style={{ scaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-white/80 via-white/30 to-transparent"
            />
          </div>

          {experiences.map((exp, idx) => (
            <ExperienceCard key={exp.company} exp={exp} idx={idx} />
          ))}
        </ol>

        {/* Latest project */}
        <div>
          <PersonalProject />
        </div>
      </div>
    </section>
  )
}