"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  ArrowRight, Sparkles, Camera, ShoppingBag, CheckCircle,
  Search, Bell, Menu, Star, Zap, Home, Heart, User, ScanFace,
  Droplets, Wind
} from "lucide-react"
import { motion, useInView, type Variants } from "framer-motion"
import { useRef, useEffect, useState } from "react"

/* ─── Data ──────────────────────────────────────────────── */
const features = [
  { icon: ScanFace,     tag: "IA",          title: "Analyse Faciale",    description: "Détectez votre type de peau et vos besoins en quelques secondes." },
  { icon: Sparkles,     tag: "Précis",       title: "Diagnostic Complet", description: "Hydratation, élasticité, texture et éclat analysés en détail." },
  { icon: ShoppingBag,  tag: "Personnalisé", title: "Produits Adaptés",   description: "Des recommandations ciblées selon votre profil unique." },
  { icon: CheckCircle,  tag: "Gratuit",      title: "Suivi Progrès",      description: "Comparez vos analyses et voyez l'évolution de votre peau." },
]

const steps = [
  { number: "01", title: "Prenez une photo",      description: "Capturez votre visage en bonne lumière naturelle" },
  { number: "02", title: "Analyse en temps réel", description: "Notre IA GPT-4o examine chaque détail de votre peau" },
  { number: "03", title: "Recevez vos résultats", description: "Routine personnalisée et produits recommandés" },
]

const heroScores = [
  { label: "Hydratation", value: 78, icon: Droplets },
  { label: "Éclat",       value: 85, icon: Sparkles },
  { label: "Texture",     value: 72, icon: Wind },
]

/* ─── Animated counter ──────────────────────────────────── */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = Math.ceil(to / 40)
    const id = setInterval(() => {
      start = Math.min(start + step, to)
      setCount(start)
      if (start >= to) clearInterval(id)
    }, 30)
    return () => clearInterval(id)
  }, [inView, to])
  return <span ref={ref}>{count}{suffix}</span>
}

/* ─── Animated score bar ────────────────────────────────── */
function AnimatedBar({ value, delay = 0 }: { value: number; delay?: number }) {
  return (
    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-primary rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1.2, delay, ease: "easeOut" }}
      />
    </div>
  )
}

/* ─── Hero illustration ─────────────────────────────────── */
function HeroCard() {
  return (
    <div className="relative flex items-center justify-center py-8">

      {/* Decorative blurred circles */}
      <div className="absolute w-64 h-64 bg-primary/10 rounded-full blur-3xl top-0 right-0 pointer-events-none" />
      <div className="absolute w-48 h-48 bg-accent/30 rounded-full blur-2xl bottom-0 left-0 pointer-events-none" />

      {/* Floating badge — skin type */}
      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-2 -right-4 z-20 bg-primary text-primary-foreground rounded-2xl px-3 py-2 shadow-xl"
      >
        <p className="text-xs font-bold">⚖️ Peau Mixte</p>
        <p className="text-xs opacity-70">Score : 87 / 100</p>
      </motion.div>

      {/* Floating badge — routine ready */}
      <motion.div
        animate={{ y: [6, -6, 6] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-2 -left-4 z-20 bg-card border border-border rounded-2xl px-3 py-2 shadow-xl"
      >
        <p className="text-xs font-bold text-foreground">✅ Routine générée</p>
        <p className="text-xs text-muted-foreground">4 étapes personnalisées</p>
      </motion.div>

      {/* Floating dot — top left */}
      <motion.div
        animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute top-6 left-6 w-3 h-3 bg-primary rounded-full"
      />
      {/* Floating dot — bottom right */}
      <motion.div
        animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.9, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        className="absolute bottom-8 right-8 w-2 h-2 bg-primary/60 rounded-full"
      />

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
        className="relative w-full max-w-[300px] bg-card rounded-3xl border border-border shadow-2xl overflow-hidden"
      >
        {/* Face scan area */}
        <div className="relative h-56 bg-secondary overflow-hidden">
          {/* Grid overlay */}
          <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Face silhouette */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              {/* Outer ring pulse */}
              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-primary/20 -m-4"
              />
              {/* Face oval */}
              <div className="w-28 h-36 rounded-full bg-background/60 border-2 border-primary/40 flex items-center justify-center relative overflow-hidden">
                {/* Eyes */}
                <div className="flex gap-5 mb-2">
                  <div className="w-2.5 h-1.5 bg-primary/50 rounded-full" />
                  <div className="w-2.5 h-1.5 bg-primary/50 rounded-full" />
                </div>
                {/* Scanning line */}
                <motion.div
                  animate={{ y: ["-120%", "220%"] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear", repeatDelay: 0.8 }}
                  className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-80"
                />
              </div>
              {/* Corner scan markers */}
              {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((pos, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  className={`absolute ${pos} w-3 h-3 border-primary`}
                  style={{
                    borderTopWidth:    i < 2 ? 2 : 0,
                    borderBottomWidth: i >= 2 ? 2 : 0,
                    borderLeftWidth:   i % 2 === 0 ? 2 : 0,
                    borderRightWidth:  i % 2 === 1 ? 2 : 0,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Scanning label */}
          <motion.div
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-3 left-0 right-0 flex justify-center"
          >
            <span className="bg-primary/90 text-primary-foreground text-xs px-3 py-1 rounded-full font-medium">
              Analyse IA en cours…
            </span>
          </motion.div>

          {/* Measurement dots */}
          {[
            { top: "30%", left: "15%", label: "T-zone" },
            { top: "55%", right: "12%", label: "Joue" },
          ].map(({ label, ...style }, i) => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.8 }}
              className="absolute"
              style={style}
            >
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span className="absolute left-3 top-0 text-[9px] text-primary font-medium whitespace-nowrap">
                {label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Score section */}
        <div className="p-4 space-y-3">
          {heroScores.map(({ label, value, icon: Icon }, i) => (
            <div key={label} className="flex items-center gap-2">
              <Icon className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="text-xs text-muted-foreground w-20">{label}</span>
              <div className="flex-1">
                <AnimatedBar value={value} delay={0.8 + i * 0.15} />
              </div>
              <span className="text-xs font-bold text-foreground w-6 text-right">{value}</span>
            </div>
          ))}

          {/* CTA mini */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              href="/analyze"
              className="flex items-center justify-between mt-2 bg-primary text-primary-foreground rounded-xl px-4 py-2.5 text-xs font-semibold group"
            >
              <span>Analyser ma peau</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

/* ─── Page ──────────────────────────────────────────────── */
export default function HomePage() {
  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  }
  const itemVariants: Variants = {
    hidden:  { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
  }

  return (
    <main className="min-h-screen bg-background pb-24 md:pb-0 overflow-x-hidden">

      {/* ── Header ── */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border"
      >
        <div className="max-w-5xl mx-auto px-5">
          <div className="flex items-center justify-between h-16">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-accent/50 transition-colors"
            >
              <Menu className="h-5 w-5 text-foreground" />
            </motion.button>
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.04 }}
            >
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-xl font-serif font-bold text-foreground tracking-wide">GlowAI</span>
            </motion.div>
            <div className="flex items-center gap-1">
              {[Search, Bell].map((Icon, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-accent/50 transition-colors"
                >
                  <Icon className="h-5 w-5 text-foreground" />
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </motion.header>

      <div className="max-w-5xl mx-auto px-5">

        {/* ── Hero ── */}
        <section className="pt-10 pb-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">

            {/* Left — text */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.span
                variants={itemVariants}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-5 uppercase tracking-wider"
              >
                <Sparkles className="w-3 h-3" /> Intelligence Artificielle
              </motion.span>

              <motion.h1
                variants={itemVariants}
                className="text-4xl sm:text-5xl font-serif font-bold text-foreground leading-tight mb-4"
              >
                Soin naturel pour<br />
                <span className="text-primary relative">
                  une peau saine
                  {/* Underline decoration */}
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary/30 origin-left block rounded-full"
                  />
                </span>
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="text-muted-foreground text-base leading-relaxed max-w-md mb-8"
              >
                Analyse IA de votre visage en quelques secondes. Découvrez votre type de peau et votre routine idéale.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-10">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button size="lg" asChild className="rounded-full px-8 font-semibold text-sm shadow-lg">
                    <Link href="/analyze">
                      Analyser ma peau <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button variant="outline" size="lg" asChild className="rounded-full px-8 font-semibold text-sm bg-card border-border">
                    <Link href="#comment-ca-marche">Comment ça marche</Link>
                  </Button>
                </motion.div>
              </motion.div>

              {/* Stats */}
              <motion.div variants={itemVariants} className="flex items-center gap-6 flex-wrap">
                {[
                  { value: 98, suffix: "%", label: "Précision" },
                  { value: 10, suffix: "K+", label: "Analyses" },
                  { value: 50, suffix: "+",  label: "Marques" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-xl font-bold text-foreground">
                      <Counter to={s.value} suffix={s.suffix} />
                    </p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                ))}
                <div className="hidden sm:flex items-center gap-1 ml-2">
                  {[1,2,3,4,5].map(i => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1 + i * 0.1 }}
                    >
                      <Star className="w-4 h-4 fill-primary text-primary" />
                    </motion.div>
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">4.9/5</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right — animated illustration */}
            <div className="hidden lg:block">
              <HeroCard />
            </div>
          </div>
        </section>

        {/* ── Category Filter ── */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="pb-8"
        >
          <div className="flex gap-2 overflow-x-auto pb-2">
            {["Tout", "Type de peau", "Routine", "Produits", "Conseils"].map((cat, i) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
                  i === 0
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-card text-foreground border-border hover:border-primary/50 hover:shadow-sm"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* ── Features Grid ── */}
        <section id="features" className="pb-12">
          <motion.div
            className="grid grid-cols-2 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="bg-card rounded-2xl p-5 border border-border hover:shadow-lg transition-shadow relative group cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="w-11 h-11 bg-secondary rounded-xl flex items-center justify-center"
                  >
                    <feature.icon className="w-5 h-5 text-primary" />
                  </motion.div>
                  <span className="text-xs font-semibold text-muted-foreground">{feature.tag}</span>
                </div>
                <h3 className="font-serif font-bold text-foreground mb-1 text-base">{feature.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  className="absolute bottom-4 right-4 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-sm"
                >
                  <ArrowRight className="w-4 h-4 text-primary-foreground" />
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ── CTA Banner ── */}
        <section className="pb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-primary rounded-3xl p-8 text-center relative overflow-hidden"
          >
            {/* Animated orbs */}
            <motion.div
              animate={{ x: [0, 20, 0], y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"
            />
            <motion.div
              animate={{ x: [0, -15, 0], y: [0, 12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-0 left-0 w-36 h-36 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"
            />
            <div className="relative">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4"
              >
                <Camera className="w-8 h-8 text-primary-foreground" />
              </motion.div>
              <h2 className="text-2xl font-serif font-bold text-primary-foreground mb-2">
                Prête à analyser votre peau ?
              </h2>
              <p className="text-primary-foreground/70 text-sm mb-6 max-w-xs mx-auto">
                Gratuit, rapide et personnalisé. Votre routine sur mesure en 30 secondes.
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="secondary" size="lg" asChild className="rounded-full px-8 font-semibold shadow-lg">
                  <Link href="/analyze">
                    Commencer l'analyse <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* ── How it works ── */}
        <section id="comment-ca-marche" className="pb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h2 className="text-2xl font-serif font-bold text-foreground">Comment ça marche</h2>
            <p className="text-muted-foreground text-sm mt-1">3 étapes pour votre diagnostic personnalisé</p>
          </motion.div>
          <div className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.12, ease: "easeOut" }}
                whileHover={{ x: 4 }}
                className="bg-card rounded-2xl p-5 border border-border flex items-center gap-5 cursor-default"
              >
                <motion.div
                  animate={{ opacity: [0.15, 0.35, 0.15] }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.8 }}
                  className="text-3xl font-serif font-bold text-primary shrink-0 w-12 text-center"
                >
                  {step.number}
                </motion.div>
                <div className="w-px h-10 bg-border shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground text-sm">{step.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center mt-6"
          >
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Button size="lg" asChild className="rounded-full px-8 shadow-md">
                <Link href="/analyze">
                  Commencer <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </section>

      </div>

      {/* ── Footer ── */}
      <footer className="border-t border-border py-8 hidden md:block">
        <div className="max-w-5xl mx-auto px-5 flex items-center justify-between">
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 cursor-default">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="font-serif font-bold text-foreground text-sm">GlowAI</span>
          </motion.div>
          <p className="text-xs text-muted-foreground">© 2026 GlowAI. Tous droits réservés.</p>
          <nav className="flex gap-6">
            {["Fonctionnalités", "Comment ça marche"].map((label) => (
              <motion.div key={label} whileHover={{ y: -1 }}>
                <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                  {label}
                </Link>
              </motion.div>
            ))}
          </nav>
        </div>
      </footer>

      {/* ── Mobile Bottom Nav ── */}
      <motion.nav
        initial={{ y: 80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="md:hidden fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border z-50"
      >
        <div className="flex items-center justify-around h-16 px-4">
          {[
            { href: "/",        icon: Home,  label: "Accueil",   active: true },
            { href: "#",        icon: Heart, label: "Favoris",   active: false },
          ].map(({ href, icon: Icon, label, active }) => (
            <Link key={label} href={href} className={`flex flex-col items-center gap-1 ${active ? "text-primary" : "text-muted-foreground"}`}>
              <Icon className="h-5 w-5" />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          ))}

          {/* Center camera button */}
          <Link href="/analyze" className="flex flex-col items-center gap-1 -mt-6">
            <motion.div
              whileTap={{ scale: 0.9 }}
              animate={{ boxShadow: ["0 4px 20px rgba(0,0,0,0.2)", "0 6px 28px rgba(0,0,0,0.35)", "0 4px 20px rgba(0,0,0,0.2)"] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="w-14 h-14 bg-primary rounded-full flex items-center justify-center"
            >
              <Camera className="h-6 w-6 text-primary-foreground" />
            </motion.div>
          </Link>

          {[
            { icon: Zap,  label: "Résultats" },
            { icon: User, label: "Profil" },
          ].map(({ icon: Icon, label }) => (
            <button key={label} className="flex flex-col items-center gap-1 text-muted-foreground">
              <Icon className="h-5 w-5" />
              <span className="text-xs">{label}</span>
            </button>
          ))}
        </div>
      </motion.nav>

    </main>
  )
}
