"use client"

import {
  CERTIFICATIONS,
  EDUCATION,
  HERO_TYPING_TITLES,
  INTERESTS,
  INTERNSHIPS,
  LANGUAGES,
  PORTFOLIO_LINKS,
  PORTFOLIO_PROFILE,
  PROJECTS,
  SOFT_SKILLS,
  TECHNICAL_SKILL_GROUPS,
} from "@/data/portfolio"
import {
  Award,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  FileText,
  GraduationCap,
  LocateFixed,
  Mail,
  MapPin,
  Phone,
  Rocket,
  ScrollText,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react"
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconFileCv,
} from "@tabler/icons-react"
import { motion } from "motion/react"
import { type ReactNode, useEffect, useMemo, useState } from "react"

const certificationIcons = [
  Award,
  ShieldCheck,
  Code2,
  BookOpen,
  ScrollText,
  Sparkles,
  Rocket,
]

function useTypingText(words: string[], typingSpeed = 90, deletingSpeed = 45) {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex % words.length]
    const timeout = window.setTimeout(
      () => {
        if (!isDeleting) {
          const nextText = currentWord.slice(0, displayText.length + 1)
          setDisplayText(nextText)

          if (nextText === currentWord) {
            window.setTimeout(() => setIsDeleting(true), 1200)
          }
          return
        }

        const nextText = currentWord.slice(0, Math.max(displayText.length - 1, 0))
        setDisplayText(nextText)

        if (nextText.length === 0) {
          setIsDeleting(false)
          setWordIndex((prev) => (prev + 1) % words.length)
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    )

    return () => window.clearTimeout(timeout)
  }, [deletingSpeed, displayText, isDeleting, typingSpeed, wordIndex, words])

  return displayText
}

const sectionAnimation = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" },
}

export function PortfolioHome() {
  const typingText = useTypingText(HERO_TYPING_TITLES)
  const contactCards = useMemo(
    () => [
      {
        label: "Phone",
        value: PORTFOLIO_PROFILE.phone,
        href: `tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, "")}`,
        icon: Phone,
      },
      {
        label: "Email",
        value: PORTFOLIO_PROFILE.email,
        href: `mailto:${PORTFOLIO_PROFILE.email}`,
        icon: Mail,
      },
      {
        label: "Location",
        value: PORTFOLIO_PROFILE.location,
        href: "#contact",
        icon: MapPin,
      },
    ],
    []
  )

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-2 pb-10 md:px-4">
      <section
        id="home"
        className="grid min-h-[calc(100dvh-8rem)] scroll-mt-28 items-center gap-8 py-6 lg:grid-cols-[1.2fr_0.8fr] lg:py-12"
      >
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-zinc-700 shadow-sm backdrop-blur-xl dark:text-zinc-200">
            <LocateFixed className="h-4 w-4 text-violet-500" />
            Based in {PORTFOLIO_PROFILE.location}
          </div>

          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl lg:text-7xl">
              {PORTFOLIO_PROFILE.heroTitle}
            </h1>
            <div className="flex min-h-8 items-center gap-2 text-lg font-semibold text-violet-600 dark:text-violet-300 sm:text-2xl">
              <span>{typingText}</span>
              <span className="h-6 w-px animate-pulse bg-current" aria-hidden="true" />
            </div>
            <p className="max-w-3xl text-base leading-8 text-zinc-600 dark:text-zinc-300 sm:text-lg">
              {PORTFOLIO_PROFILE.heroDescription}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <HeroButton
              href={PORTFOLIO_LINKS.resume}
              isExternal={PORTFOLIO_LINKS.resume !== "#"}
            >
              <FileText className="h-4 w-4" />
              Download Resume
            </HeroButton>
            <HeroButton href="#projects">
              <Rocket className="h-4 w-4" />
              View Projects
            </HeroButton>
            <HeroButton href="#contact">
              <Mail className="h-4 w-4" />
              Contact Me
            </HeroButton>
          </div>

          <div className="flex flex-wrap gap-3">
            <SocialButton
              href={PORTFOLIO_LINKS.github}
              label="GitHub"
              icon={<IconBrandGithub className="h-5 w-5" />}
            />
            <SocialButton
              href={PORTFOLIO_LINKS.linkedin}
              label="LinkedIn"
              icon={<IconBrandLinkedin className="h-5 w-5" />}
            />
            <SocialButton
              href={PORTFOLIO_LINKS.resume}
              label="Resume"
              icon={<IconFileCv className="h-5 w-5" />}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-violet-500/20 via-transparent to-cyan-400/15 blur-3xl" />
          <div className="glass-panel grid gap-4 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
                  Profile Snapshot
                </p>
                <h2 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-100 sm:text-3xl">
                  {PORTFOLIO_PROFILE.name}
                </h2>
                <p className="max-w-md text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base">
                  {PORTFOLIO_PROFILE.role}
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-3 text-violet-500 shadow-sm dark:text-violet-300">
                <UserRound className="h-8 w-8" />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {contactCards.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4 transition-transform duration-300 hover:-translate-y-1 hover:border-violet-400/40"
                >
                  <item.icon className="mb-3 h-5 w-5 text-violet-500 dark:text-violet-300" />
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm font-medium text-zinc-700 dark:text-zinc-200">
                    {item.value}
                  </p>
                </a>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <InfoCard
                icon={<GraduationCap className="h-5 w-5" />}
                title="Education"
                description="B.Tech in Computer Science and Engineering at SRK Institute of Technology"
              />
              <InfoCard
                icon={<BriefcaseBusiness className="h-5 w-5" />}
                title="Focus"
                description="Full Stack Development, Artificial Intelligence, and Software Engineering"
              />
            </div>
          </div>
        </motion.div>
      </section>

      <SectionHeading
        id="about"
        eyebrow="About Me"
        title="Professional profile built for modern developer roles"
        description={PORTFOLIO_PROFILE.about}
      />

      <motion.section
        {...sectionAnimation}
        className="grid scroll-mt-28 gap-6 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <div className="glass-panel p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-3 text-violet-500 dark:text-violet-300">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                Education
              </p>
              <h3 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
                Academic journey
              </h3>
            </div>
          </div>

          <div className="grid gap-4">
            {EDUCATION.map((item) => (
              <motion.article
                key={`${item.degree}-${item.duration}`}
                whileHover={{ y: -4, scale: 1.01 }}
                className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-sm backdrop-blur-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">
                      {item.degree}
                    </h4>
                    {item.specialization ? (
                      <p className="text-sm text-zinc-600 dark:text-zinc-300">
                        {item.specialization}
                      </p>
                    ) : null}
                  </div>
                  <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 text-sm text-violet-600 dark:text-violet-300">
                    {item.duration}
                  </span>
                </div>
                <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-200">
                  {item.institution}
                </p>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{item.score}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-3 text-cyan-500 dark:text-cyan-300">
              <Brain className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                Soft Skills
              </p>
              <h3 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
                Work style strengths
              </h3>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {SOFT_SKILLS.map((skill) => (
              <motion.div
                key={skill}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-white/15 bg-white/10 px-4 py-4 text-sm font-medium text-zinc-700 shadow-sm dark:text-zinc-200"
              >
                {skill}
              </motion.div>
            ))}
          </div>

          <div className="mt-6 rounded-3xl border border-white/15 bg-gradient-to-br from-violet-500/10 to-cyan-400/10 p-5">
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Languages
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {LANGUAGES.map((language) => (
                <span
                  key={language}
                  className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-zinc-700 dark:text-zinc-200"
                >
                  {language}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <SectionHeading
        id="skills"
        eyebrow="Technical Skills"
        title="Core technologies across development and AI projects"
        description="Animated progress bars highlight the tools and technologies I actively work with while maintaining a clean, recruiter-friendly presentation."
      />

      <motion.section
        {...sectionAnimation}
        className="grid scroll-mt-28 gap-6 lg:grid-cols-2"
      >
        {TECHNICAL_SKILL_GROUPS.map((group, groupIndex) => (
          <div key={group.title} className="glass-panel p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-3">
              <h3 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100">
                {group.title}
              </h3>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                {group.skills.length} skills
              </span>
            </div>

            <div className="space-y-4">
              {group.skills.map((skill, skillIndex) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-medium text-zinc-700 dark:text-zinc-200">
                      {skill.name}
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400">
                      {skill.progress}%
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-zinc-200/70 dark:bg-zinc-800/80">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.progress}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.8,
                        delay: groupIndex * 0.12 + skillIndex * 0.05,
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </motion.section>

      <SectionHeading
        id="projects"
        eyebrow="Projects"
        title="Selected work focused on real-world impact"
        description="Each project card uses subtle motion and glass surfaces to preserve the existing design language while making the portfolio more interactive."
      />

      <motion.section
        {...sectionAnimation}
        className="grid scroll-mt-28 gap-6 lg:grid-cols-2"
      >
        {PROJECTS.map((project, index) => (
          <motion.article
            key={project.title}
            whileHover={{ y: -8, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            className="glass-panel group relative overflow-hidden p-6 sm:p-8"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-400/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative z-10 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                    Project 0{index + 1}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-violet-600 dark:text-violet-300">
                    {project.subtitle}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3 text-violet-500 dark:text-violet-300">
                  <Rocket className="h-5 w-5" />
                </div>
              </div>

              <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-zinc-600 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.section>

      <motion.section
        {...sectionAnimation}
        className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]"
      >
        <div className="glass-panel p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-3 text-cyan-500 dark:text-cyan-300">
              <BriefcaseBusiness className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                Internships
              </p>
              <h3 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
                Practical exposure
              </h3>
            </div>
          </div>

          <div className="space-y-4">
            {INTERNSHIPS.map((internship) => (
              <motion.div
                key={internship.title}
                whileHover={{ x: 4 }}
                className="rounded-3xl border border-white/15 bg-white/10 p-5"
              >
                <h4 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">
                  {internship.title}
                </h4>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                  {internship.organization}
                </p>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                  {internship.duration}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-3 text-violet-500 dark:text-violet-300">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                Certifications
              </p>
              <h3 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
                Verified learning milestones
              </h3>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {CERTIFICATIONS.map((certification, index) => {
              const Icon = certificationIcons[index % certificationIcons.length]

              return (
                <motion.div
                  key={certification}
                  whileHover={{ y: -6 }}
                  className="rounded-3xl border border-white/15 bg-white/10 p-5"
                >
                  <div className="mb-4 inline-flex rounded-2xl border border-white/15 bg-white/10 p-3 text-violet-500 dark:text-violet-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-sm leading-7 text-zinc-700 dark:text-zinc-200">
                    {certification}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.section>

      <motion.section
        {...sectionAnimation}
        className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <div className="glass-panel p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-3 text-cyan-500 dark:text-cyan-300">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                Interests
              </p>
              <h3 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
                Areas that keep me curious
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {INTERESTS.map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-zinc-700 dark:text-zinc-200"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        <section id="contact" className="glass-panel scroll-mt-28 p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-3 text-violet-500 dark:text-violet-300">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                Contact
              </p>
              <h3 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
                Let&apos;s connect
              </h3>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {contactCards.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-3xl border border-white/15 bg-white/10 p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <item.icon className="mb-3 h-5 w-5 text-violet-500 dark:text-violet-300" />
                <p className="text-xs uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </p>
                <p className="mt-2 text-sm font-medium text-zinc-700 dark:text-zinc-200">
                  {item.value}
                </p>
              </a>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <HeroButton href={`mailto:${PORTFOLIO_PROFILE.email}`}>
              <Mail className="h-4 w-4" />
              Email Me
            </HeroButton>
            <HeroButton href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, "")}`}>
              <Phone className="h-4 w-4" />
              Call Me
            </HeroButton>
          </div>
        </section>
      </motion.section>
    </div>
  )
}

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <motion.section
      id={id}
      {...sectionAnimation}
      className="scroll-mt-28 space-y-3 pt-2"
    >
      <p className="text-sm uppercase tracking-[0.28em] text-violet-600 dark:text-violet-300">
        {eyebrow}
      </p>
      <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-4xl">
        {title}
      </h2>
      <p className="max-w-3xl text-base leading-8 text-zinc-600 dark:text-zinc-300">
        {description}
      </p>
    </motion.section>
  )
}

function HeroButton({
  href,
  children,
  isExternal = false,
}: {
  href: string
  children: ReactNode
  isExternal?: boolean
}) {
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
    >
      {children}
    </a>
  )
}

function SocialButton({
  href,
  label,
  icon,
}: {
  href: string
  label: string
  icon: ReactNode
}) {
  return (
    <a
      href={href}
      target={href === "#" ? undefined : "_blank"}
      rel={href === "#" ? undefined : "noreferrer"}
      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-medium text-zinc-700 shadow-sm backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 dark:text-zinc-200"
    >
      {icon}
      {label}
      <ExternalLink className="h-4 w-4" />
    </a>
  )
}

function InfoCard({
  icon,
  title,
  description,
}: {
  icon: ReactNode
  title: string
  description: string
}) {
  return (
    <div className="rounded-3xl border border-white/15 bg-white/10 p-5">
      <div className="mb-4 inline-flex rounded-2xl border border-white/15 bg-white/10 p-3 text-violet-500 dark:text-violet-300">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
        {description}
      </p>
    </div>
  )
}
