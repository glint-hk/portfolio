import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Moon,
  Sun,
  Bot,
  Rocket,
  Workflow,
  BarChart3,
  CloudCog,
  ArrowRight,
  Mail,
  Calendar,
  Linkedin,
  Menu,
  X,
  CheckCircle2,
  PersonStandingIcon,
} from "lucide-react";

// ============================================
// DATA: THE 5 PREMIUM OFFERINGS
// ============================================
const services = [
  {
    id: "01",
    title: "AI Product Build & Integration",
    icon: Bot,
    description:
      "Operationalize AI at scale. From product audit to deployed LLM architecture, giving your startup a tangible AI moat.",
    deliverables: [
      "Custom LLM Architecture",
      "RAG Pipelines",
      "Investor-Ready Analytics",
    ],
    price: "$1.5k - $2.5k / Sprint",
    featured: true,
  },
  {
    id: "02",
    title: "MVP Build Sprint",
    icon: Rocket,
    description:
      "Whiteboard to deployed product in 4-6 weeks. Full-stack execution combined with product strategy to hit your next funding milestone.",
    deliverables: [
      "React/PHP/SQL Stack",
      "PRD & Wireframes",
      "Event Tracking Setup",
    ],
    price: "$1.2k - $2k / Project",
    featured: false,
  },
  {
    id: "03",
    title: "Fractional Head of Product",
    icon: Workflow,
    description:
      "Embedded PM leadership. I translate abstract business goals into precise engineering tickets and manage the agile sprint cycles.",
    deliverables: ["Roadmap Ownership", "Sprint Planning", "KPI Dashboards"],
    price: "From $0.8k / mo",
    featured: false,
  },
  {
    id: "04",
    title: "Data Infrastructure",
    icon: BarChart3,
    description:
      "Enterprise-grade tracking. Stop flying blind and start capturing the funnel metrics that Series A investors demand.",
    deliverables: [
      "Mixpanel/PostHog Setup",
      "Funnel Instrumentation",
      "Growth Audit",
    ],
    price: "From $0.8k / mo",
    featured: false,
  },
  {
    id: "05",
    title: "Cloud & DevOps Setup",
    icon: CloudCog,
    description:
      "Bulletproof infrastructure. Automated CI/CD, scalable environments, and security hardening led by a GCP Certified Architect.",
    deliverables: [
      "CI/CD Pipelines",
      "Environment Setup",
      "Security Hardening",
    ],
    price: "$1.2k - $2k / Project",
    featured: false,
  },
];

// ============================================
// ANIMATION VARIANTS (Framer Motion)
// ============================================
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

// ============================================
// MAIN COMPONENT
// ============================================
export default function Portfolio() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle Dark Mode Toggle
  // Replace your existing isDark state and useEffect with this:
  const [isDark, setIsDark] = useState(() => {
    // Check local storage first, fallback to system preference
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) {
        return savedTheme === "dark";
      }
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return true; // Default to dark mode
  });

  // Handle Dark Mode Toggle & Persistence
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  // Handle Scroll state for Navbar
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-50 font-sans transition-colors duration-500 selection:bg-indigo-500/30">
      {/* NAVIGATION */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md border-slate-200 dark:border-zinc-800 py-4"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-tighter"
          >
            Hrishikesh
            <span className="text-indigo-600 dark:text-indigo-400">.</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#services"
              className="text-sm font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              Services
            </a>
            <a
              href="#work"
              className="text-sm font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              Selected Work
            </a>
            <a
              href="#bharosa"
              className="text-sm font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              Bharosa
            </a>
            <a
              href="#builds"
              className="text-sm font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              Build Log
            </a>
            <a
              href="#process"
              className="text-sm font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              Process
            </a>

            {/* Theme Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full bg-slate-200 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <a
              href="https://cal.com/hrishikesh-kumar/30-min-strategy-call"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-zinc-950 text-sm font-medium rounded-full hover:scale-105 transition-transform"
            >
              Book Strategy Call
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsDark(!isDark)}>
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md pt-24 px-6 md:hidden flex flex-col gap-6"
          >
            <a
              href="#services"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-semibold tracking-tight border-b border-slate-100 dark:border-zinc-900 pb-4"
            >
              Expertise
            </a>
            <a
              href="#work"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-semibold tracking-tight border-b border-slate-100 dark:border-zinc-900 pb-4"
            >
              Selected Work
            </a>
            <a
              href="#process"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-semibold tracking-tight border-b border-slate-100 dark:border-zinc-900 pb-4"
            >
              Process
            </a>
            <a
              href="https://cal.com/hrishikesh-kumar/30-min-strategy-call"
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-4 px-6 py-4 bg-indigo-600 text-white text-center font-medium rounded-full"
            >
              Book Strategy Call
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative pt-40 pb-20 overflow-hidden flex flex-col justify-center min-h-[90vh]">
        {/* Abstract Background Elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/20 blur-[100px] rounded-full mix-blend-multiply dark:mix-blend-screen pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/10 blur-[100px] rounded-full mix-blend-multiply dark:mix-blend-screen pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-pulse" />
              Accepting Engagements for Q3 2026
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.1] mb-8"
            >
              The Fractional Co-Founder <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500 dark:from-indigo-400 dark:to-emerald-400">
                for Early-Stage Startups.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-slate-600 dark:text-zinc-400 max-w-2xl mb-12 leading-relaxed"
            >
              I bridge the gap between executive product strategy and deep
              technical execution. From whiteboard concepts to deployed MVP,
              without the equity dilution.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#services"
                className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-zinc-950 font-medium rounded-full hover:shadow-lg hover:-translate-y-1 transition-all flex items-center gap-2"
              >
                Explore Services <ArrowRight size={18} />
              </a>
              <div className="flex items-center gap-4 text-sm font-medium text-slate-500 dark:text-zinc-500 ml-4 border-l border-slate-300 dark:border-zinc-800 pl-4">
                <span>Ex-Sr Eng @ Fortune 500 (Top 250)</span>
                <span>•</span>
                <span>PM @ Fortune 100</span>
              </div>
              <motion.div
                variants={fadeUp}
                className="flex flex-wrap gap-6 mt-2 pt-8"
              >
                {[
                  { number: "$1M+", label: "Revenue Impact" },
                  { number: "550+", label: "Developers Scaled" },
                  { number: "3yrs", label: "Enterprise AI Execution" },
                  { number: "IIM", label: "Lucknow MBA" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                      {stat.number}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-zinc-500">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="services"
        className="py-32 bg-white dark:bg-zinc-900/50 border-t border-slate-200 dark:border-zinc-800/50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
              Core Offerings
            </h2>
            <p className="text-slate-600 dark:text-zinc-400 text-lg max-w-xl">
              High-leverage engagements designed specifically for seed and
              Series A founders moving fast.
            </p>
          </motion.div>

          {/* Grid Layout: 2 featured on top, 3 standard on bottom */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            <AnimatePresence>
              {services.map((service, index) => {
                const Icon = service.icon;
                const isFeatured = service.featured || index === 1; // Make first two featured sizing

                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -5 }}
                    className={`group relative p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/50 hover:bg-white dark:hover:bg-zinc-900 overflow-hidden transition-colors ${
                      isFeatured ? "lg:col-span-3" : "lg:col-span-2"
                    }`}
                  >
                    {/* Hover Gradient Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent dark:from-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className="relative z-10 flex flex-col h-full">
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-zinc-900 flex items-center justify-center border border-indigo-200 dark:border-zinc-800 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                          <Icon size={24} strokeWidth={1.5} />
                        </div>
                        <span className="text-xs font-mono text-slate-400 dark:text-zinc-500">
                          {service.id}
                        </span>
                      </div>

                      <h3 className="text-xl md:text-2xl font-semibold mb-3">
                        {service.title}
                      </h3>
                      <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-8 flex-grow">
                        {service.description}
                      </p>

                      <div className="space-y-3 mb-8">
                        {service.deliverables.map((item, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-3 text-sm text-slate-700 dark:text-zinc-300"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-emerald-500"
                            />
                            {item}
                          </div>
                        ))}
                      </div>

                      <div className="pt-6 border-t border-slate-200 dark:border-zinc-800 flex justify-between items-center mt-auto">
                        <span className="font-medium text-indigo-600 dark:text-indigo-400">
                          {service.price}
                        </span>
                        <a
                          href="#contact"
                          className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-slate-900 dark:text-white"
                        >
                          <ArrowRight size={20} />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>
      <section
        id="work"
        className="py-32 border-t border-slate-200 dark:border-zinc-800/50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
              Selected Work
            </h2>
            <p className="text-slate-600 dark:text-zinc-400 text-lg">
              Real products. Measurable outcomes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                label: "AI Product Scale",
                company: "Fortune 500 (Top 250)",
                description:
                  "Scaled an intelligent AI assistant to 550+ developers. Engineered front-end for 5 LLM Q&A tools, reducing query resolution time by 40%.",
                tags: ["LLM", "React", "AI/ML"],
                metric: "550+ users · 40% faster resolution",
                color: "indigo",
              },
              {
                label: "Product Strategy & Revenue",
                company: "Fortune 500 (Top 250)",
                description:
                  "Revamped a legacy security product to replace obsolete infrastructure. Drove full stakeholder alignment and generated $1M in new revenue.",
                tags: ["Product Strategy", "Stakeholder Mgmt", "B2B"],
                metric: "$1M revenue impact",
                color: "emerald",
              },
              {
                label: "PM & Data Infrastructure",
                company: "Fortune 100",
                description:
                  "Managed data tracking and campaign attribution infrastructure for a Fortune 100 financial platform processing millions of user events.",
                tags: ["Data Strategy", "Analytics", "Agile"],
                metric: "Fortune 100 · Enterprise Scale",
                color: "indigo",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:border-indigo-300 dark:hover:border-indigo-800 transition-colors"
              >
                <div className="text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2">
                  {item.label}
                </div>
                <div className="text-lg font-semibold mb-3">{item.company}</div>
                <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-6">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="pt-4 border-t border-slate-200 dark:border-zinc-800 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  {item.metric}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED VENTURE — BHAROSA */}
      <section
        id="bharosa"
        className="py-32 bg-white dark:bg-zinc-900/50 border-t border-slate-200 dark:border-zinc-800/50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
              Featured Venture
            </h2>
            <p className="text-slate-600 dark:text-zinc-400 text-lg max-w-xl">
              A product I co-founded and took from field research to a working
              prototype: problem, guardrail logic, architecture, and build.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/50"
          >
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/15 blur-[100px] rounded-full pointer-events-none" />

            <div className="relative grid lg:grid-cols-2 gap-10 p-8 md:p-12">
              {/* Left: story */}
              <div className="flex flex-col">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
                    Fintech · AI Safety Layer
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
                    Google Startup Buildathon India 2026
                  </span>
                </div>

                <h3 className="text-3xl md:text-4xl font-semibold tracking-tight mb-2">
                  Bharosa{" "}
                  <span className="text-slate-400 dark:text-zinc-500 font-normal">
                    भरोसा
                  </span>
                </h3>
                <div className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-5">
                  Co-founder, Product · Voice-first UPI companion
                </div>

                <p className="text-slate-600 dark:text-zinc-400 leading-relaxed mb-4">
                  Senior citizens in India lost ₹4,005 crore to cyber fraud in
                  2025, and many older adults, digital beginners, and people
                  with disabilities avoid UPI out of fear. No payment app
                  checks the person, the moment, and the context before the
                  PIN.
                </p>
                <p className="text-slate-600 dark:text-zinc-400 leading-relaxed mb-8">
                  Bharosa lets the user pay by speaking one sentence in Hindi
                  or English. Gemini extracts the payee, amount, and purpose,
                  35 guardrails check for fake QR codes, scam calls, and
                  unusual amounts, and a trusted family guardian approves
                  anything risky. The PIN stays in the user's own UPI app.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 mb-8 border-y border-slate-200 dark:border-zinc-800">
                  {[
                    ["35", "guardrails designed"],
                    ["31", "running in the prototype"],
                    ["15", "field interviews"],
                    ["2", "languages, Hindi + English"],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                        {value}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-zinc-500">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 mb-8">
                  {[
                    "AI suggests, fixed rules decide: model output can only raise risk, never lower it",
                    "Guardian approves risky payments, but can't start one or see the balance",
                    "Never sees the PIN and never moves money; hands off through a standard UPI intent",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-700 dark:text-zinc-300"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-emerald-500 mt-0.5 shrink-0"
                      />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {[
                    "Gemini 3.5 Flash",
                    "Firebase Hosting",
                    "Firestore",
                    "Vercel Serverless",
                    "Web Speech API",
                    "UPI Intents",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 mt-auto">
                  <a
                    href="https://bharosa-buildathon.web.app/demo/"
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-zinc-950 text-sm font-medium rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
                  >
                    Try the prototype <ArrowRight size={16} />
                  </a>
                  <a
                    href="https://bharosa-buildathon.web.app"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:gap-3 transition-all"
                  >
                    Landing page <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              {/* Right: flow + architecture */}
              <div className="flex flex-col gap-6">
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {[
                    ["1", "Speak", "Payee, amount, purpose in one sentence"],
                    ["2", "Scan", "Voice and vibration guide the camera"],
                    ["3", "Check", "Guardrails run before the PIN"],
                    ["4", "Say it back", "Repeat a random detail to confirm"],
                    ["5", "Pay", "Own UPI app opens pre-filled"],
                  ].map(([step, title, desc]) => (
                    <div
                      key={step}
                      className="p-3 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80"
                    >
                      <div className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 mb-1">
                        0{step}
                      </div>
                      <div className="text-sm font-semibold leading-tight mb-1">
                        {title}
                      </div>
                      <div className="hidden sm:block text-xs text-slate-500 dark:text-zinc-500 leading-snug">
                        {desc}
                      </div>
                    </div>
                  ))}
                </div>

                <a
                  href="/bharosa-architecture.webp"
                  target="_blank"
                  rel="noreferrer"
                  className="group block rounded-2xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-white"
                >
                  <img
                    src="/bharosa-architecture.webp"
                    alt="Bharosa system architecture: senior's phone, Google Cloud guardrail engine, and guardian's phone"
                    loading="lazy"
                    width={2400}
                    height={1288}
                    className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </a>
                <div className="text-xs text-slate-500 dark:text-zinc-500">
                  System architecture: on-device speech and QR scanning, a
                  versioned guardrail engine on Google Cloud, and signed
                  guardian approvals. Click to enlarge.
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CAMPUS PLATFORMS SECTION */}
      <section
        id="campus-platforms"
        className="py-32 border-t border-slate-200 dark:border-zinc-800/50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
              Campus Platforms
            </h2>
            <p className="text-slate-600 dark:text-zinc-400 text-lg max-w-xl">
              Internal products built for IIM Lucknow — used by the full
              student body across elections, mentorship, club selection, and
              event operations.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-6"
          >
            {/* Platform 1 — Parthsaarthi */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -5 }}
              className="group flex flex-col p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/50 hover:bg-white dark:hover:bg-zinc-900 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
                  Mentorship Platform
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-1">Parthsaarthi</h3>
              <div className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-3">
                Mentor-mentee slot booking platform
              </div>
              <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
                Mentor-mentee scheduling ran on spreadsheets and WhatsApp,
                with double-bookings whenever many students reached for the
                same slot at once. Parthsaarthi replaces that with optimistic
                concurrency control on slot allocation, Google SSO login, and
                role-based access for mentors, mentees, and admins.
              </p>
              <div className="grid grid-cols-3 gap-3 pt-6 mb-6 border-t border-slate-200 dark:border-zinc-800">
                {[
                  ["[ADD]", "mentor–mentee pairs"],
                  ["[ADD]", "slots booked / term"],
                  ["[ADD]%", "fewer double-bookings"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <div className="text-lg font-semibold italic text-slate-400 dark:text-zinc-500">
                      {value}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-zinc-500">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {["React", "Vite", "Node.js", "PostgreSQL", "Google SSO"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </motion.div>

            {/* Platform 2 — Hodor */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -5 }}
              className="group flex flex-col p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/50 hover:bg-white dark:hover:bg-zinc-900 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
                  Student Elections
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-1">Hodor</h3>
              <div className="text-sm font-medium text-emerald-600 dark:text-emerald-400 mb-3">
                Student body election platform
              </div>
              <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 flex-grow italic">
                [ADD 2–3 SENTENCES: how elections were run before Hodor, and
                what Hodor does for voting integrity, authentication, and
                result transparency]
              </p>
              <div className="grid grid-cols-3 gap-3 pt-6 mb-6 border-t border-slate-200 dark:border-zinc-800">
                {[
                  ["[ADD]", "eligible voters"],
                  ["[ADD]%", "voter turnout"],
                  ["[ADD]", "elections run"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <div className="text-lg font-semibold italic text-slate-400 dark:text-zinc-500">
                      {value}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-zinc-500">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {["[Frontend]", "[Backend]", "[Database]", "[Auth]"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs italic rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-400 dark:text-zinc-500"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </motion.div>

            {/* Platform 3 — Verona */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -5 }}
              className="group flex flex-col p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/50 hover:bg-white dark:hover:bg-zinc-900 hover:border-violet-300 dark:hover:border-violet-700 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 text-xs font-medium">
                  Social Matching
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-1">Verona</h3>
              <div className="text-sm font-medium text-violet-600 dark:text-violet-400 mb-3">
                Campus social matching platform
              </div>
              <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 flex-grow italic">
                [ADD 2–3 SENTENCES: what social/connection problem Verona
                solves on campus, and the matching mechanism behind it]
              </p>
              <div className="grid grid-cols-3 gap-3 pt-6 mb-6 border-t border-slate-200 dark:border-zinc-800">
                {[
                  ["[ADD]", "students matched"],
                  ["[ADD]%", "response rate"],
                  ["[ADD]", "matches made"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <div className="text-lg font-semibold italic text-slate-400 dark:text-zinc-500">
                      {value}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-zinc-500">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {["[Frontend]", "[Backend]", "[Database]", "[Auth]"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs italic rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-400 dark:text-zinc-500"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </motion.div>

            {/* Platform 4 — Club Selection Platform (in development) */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -5 }}
              className="group flex flex-col p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/50 hover:bg-white dark:hover:bg-zinc-900 hover:border-sky-300 dark:hover:border-sky-700 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-500/10 text-sky-700 dark:text-sky-300 text-xs font-medium">
                  Club Recruitment
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-medium">
                  <span className="w-2 h-2 rounded-full bg-amber-600 dark:bg-amber-400 animate-pulse" />
                  In Development
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-1">
                Club Selection Platform
              </h3>
              <div className="text-sm font-medium text-sky-600 dark:text-sky-400 mb-3">
                Transparent club recruitment & selection
              </div>
              <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
                Club recruitment lacked transparency in how candidates were
                evaluated and selected.{" "}
                <span className="italic">
                  [ADD 1–2 SENTENCES: what the platform does — e.g.
                  structured scoring, evaluator visibility, applicant status
                  tracking]
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {["[Frontend]", "[Backend]", "[Database]", "[Auth]"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs italic rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-400 dark:text-zinc-500"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* BUILD LOG SECTION */}
      <section
        id="builds"
        className="py-32 bg-white dark:bg-zinc-900/50 border-t border-slate-200 dark:border-zinc-800/50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
              Build Log
            </h2>
            <p className="text-slate-600 dark:text-zinc-400 text-lg max-w-xl">
              Things I ship to sharpen skills and demonstrate exactly what a
              client engagement deliverable looks like — live, clickable, open
              source.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {/* Project 1 — AI Scheduling Agent */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -5 }}
              className="group flex flex-col p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/50 hover:bg-white dark:hover:bg-zinc-900 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
                  AI Product Build
                </span>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a
                    href="https://scheduling-agent-eight.vercel.app"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Live →
                  </a>
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">
                AI Scheduling Negotiation Agent
              </h3>
              <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
                An LLM-powered agent that negotiates meeting times based on
                stated priorities and calendar context — not rigid slot-picking.
                Explores the same human-nuance problem modern AI scheduling
                startups are built around.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  "Gemini API",
                  "React",
                  "Vercel Serverless",
                  "Prompt Engineering",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="https://scheduling-agent-eight.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:gap-3 transition-all"
              >
                Try the demo <ArrowRight size={16} />
              </a>
            </motion.div>

            {/* Project 2 — Founder Analytics Dashboard */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -5 }}
              className="group flex flex-col p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/50 hover:bg-white dark:hover:bg-zinc-900 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
                  Data Infrastructure
                </span>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a
                    href="https://glint-hk.github.io/analytics-dashboard-demo/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    Live →
                  </a>
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">
                Founder Analytics Dashboard
              </h3>
              <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
                A sample Data & Growth Audit deliverable — activation funnel,
                cohort retention, MRR breakdown, and channel attribution for a
                fictional SaaS startup. Every panel includes a strategic
                insight, not just a chart.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["Recharts", "React", "SaaS Metrics", "Data Strategy"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
              <a
                href="https://glint-hk.github.io/analytics-dashboard-demo/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:gap-3 transition-all"
              >
                View dashboard <ArrowRight size={16} />
              </a>
            </motion.div>

            {/* Project 3 — AI PRD Generator */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -5 }}
              className="group flex flex-col p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/50 hover:bg-white dark:hover:bg-zinc-900 hover:border-amber-300 dark:hover:border-amber-700 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-medium">
                  Fractional PM
                </span>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a
                    href="https://ai-prd-generator-bay.vercel.app"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-amber-600 dark:text-amber-400 hover:underline"
                  >
                    Live →
                  </a>
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">AI PRD Generator</h3>
              <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
                Type your product idea — get back a complete Product
                Requirements Document in the exact format I deliver for clients.
                Problem statement, prioritized features, success metrics, open
                questions, and a Sprint 1 goal.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["Gemini API", "React", "PM Frameworks", "Vercel"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
              <a
                href="https://ai-prd-generator-bay.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-amber-600 dark:text-amber-400 hover:gap-3 transition-all"
              >
                Generate a PRD <ArrowRight size={16} />
              </a>
            </motion.div>

            {/* Project 4 — Dyaus RangeSure */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -5 }}
              className="group flex flex-col p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/50 hover:bg-white dark:hover:bg-zinc-900 hover:border-sky-300 dark:hover:border-sky-700 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-500/10 text-sky-700 dark:text-sky-300 text-xs font-medium">
                  Client Build · Dyaus Advisory
                </span>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a
                    href="https://rangesure.vercel.app"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    Live →
                  </a>
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">
                RangeSure — EV Truck Range Guarantee
              </h3>
              <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
                Will this electric truck make the trip? A physics energy model on
                real routes, elevation and live weather, corrected by a model
                learned from 1,500 past trips. It plans charging stops and
                turns the result into a priced per-km route guarantee.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["Next.js", "Physics + ML", "Gemini API", "Leaflet Maps"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
              <a
                href="https://rangesure.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-sky-600 dark:text-sky-400 hover:gap-3 transition-all"
              >
                Plan a trip <ArrowRight size={16} />
              </a>
            </motion.div>

            {/* Project 5 — VayuVani */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -5 }}
              className="group flex flex-col p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/50 hover:bg-white dark:hover:bg-zinc-900 hover:border-teal-300 dark:hover:border-teal-700 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-500/10 text-teal-700 dark:text-teal-300 text-xs font-medium">
                  Health &amp; Climate AI
                </span>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a
                    href="https://github.com/glint-hk/urban-air-quality-assistant"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-teal-600 dark:text-teal-400 hover:underline"
                  >
                    Code →
                  </a>
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">
                VayuVani — Air Quality Advisor
              </h3>
              <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
                Answers whether it is safe for you to go outside today. A rules
                engine built on EPA and WHO thresholds gives a Go / Limit / Avoid
                verdict for your health profile, with mask and ventilation
                advice. A Gemini assistant answers follow-ups in English or
                Hindi.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["React", "Gemini API", "Bilingual EN/HI", "Accessibility"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
              <a
                href="https://github.com/glint-hk/urban-air-quality-assistant"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-teal-600 dark:text-teal-400 hover:gap-3 transition-all"
              >
                View the code <ArrowRight size={16} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section id="process" className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="mb-16 md:text-center"
          >
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
              How We Ship
            </h2>
            <p className="text-slate-600 dark:text-zinc-400 text-lg max-w-2xl md:mx-auto">
              A transparent, agile framework designed to get you from whiteboard
              to deployment in weeks, not months.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-[1px] bg-slate-200 dark:bg-zinc-800 -z-10" />

            {[
              {
                step: "01",
                title: "Discovery & PRD",
                desc: "We align on business goals, map the user journey, and lock in the exact Product Requirements Document (PRD).",
              },
              {
                step: "02",
                title: "The Sprint",
                desc: "Full-stack execution (React/PHP/SQL) combined with weekly agile check-ins. No black boxes, just shipped features.",
              },
              {
                step: "03",
                title: "Handoff & Growth",
                desc: "Deployment, analytics instrumentation (Mixpanel/PostHog), and comprehensive documentation for your future engineering hires.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative bg-white dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 p-8 rounded-3xl"
              >
                <div className="w-14 h-14 bg-slate-100 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-full flex items-center justify-center text-lg font-mono font-bold text-indigo-600 dark:text-indigo-400 mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="py-32 bg-slate-50 dark:bg-zinc-900/30 border-t border-slate-200 dark:border-zinc-800/50"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
              Ready to scale? Let's talk.
            </h2>
            <p className="text-slate-600 dark:text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
              Currently accepting select engagements for Q3 2026. Book a
              discovery call to discuss your product roadmap and infrastructure.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a
                href="https://cal.com/hrishikesh-kumar/30-min-strategy-call"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-8 py-4 bg-indigo-600 text-white font-medium rounded-full hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-500/20 transition-all"
              >
                <Calendar size={18} />
                Book a Strategy Call
              </a>
              <a
                href="mailto:hello@hrishikeshkumar.me"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-8 py-4 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-900 dark:text-white font-medium rounded-full hover:bg-slate-50 dark:hover:bg-zinc-700 transition-all"
              >
                <Mail size={18} />
                Send an Email
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER / CTA */}
      <footer className="py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight mb-8"
          >
            Stop hiring separate strategists <br /> and developers.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <a
              href="https://www.linkedin.com/in/glint-hk/"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-8 py-4 bg-blue-600 text-white font-medium rounded-full hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-500/20 transition-all"
            >
              <Linkedin size={20} />
              Check out my profile
            </a>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
