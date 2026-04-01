"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft, Sparkles, Droplets, Sun, Moon, ShoppingBag,
  AlertCircle, CheckCircle, ChevronRight, Download, Share2,
  Star, Bell, Zap, Flame, Wind
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface SkinAnalysis {
  skinType: { type: string; label: string; description: string; confidence: number }
  concerns: Array<{ id: string; name: string; severity: "low" | "moderate" | "high"; description: string }>
  scores: { hydration: number; elasticity: number; texture: number; radiance: number; overall: number }
  recommendations: {
    morning: Array<{ step: number; name: string; type: string; description: string; ingredients: string[] }>
    evening: Array<{ step: number; name: string; type: string; description: string; ingredients: string[] }>
  }
  products: Array<{ id: string; name: string; brand: string; type: string; price: string; description: string; benefits: string[]; keyIngredients: string[]; skinTypes: string[] }>
  tips: string[]
}

const skinTypeIcons: Record<string, string> = {
  dry: "🏜️", oily: "💧", combination: "⚖️", normal: "✨", sensitive: "🌸"
}

const skinTypeLabels: Record<string, string> = {
  dry: "Peau Sèche", oily: "Peau Grasse", combination: "Peau Mixte",
  normal: "Peau Normale", sensitive: "Peau Sensible"
}

const severityConfig: Record<string, { label: string; color: string; bg: string }> = {
  low:      { label: "Léger",     color: "text-green-700",  bg: "bg-green-100" },
  moderate: { label: "Modéré",    color: "text-amber-700",  bg: "bg-amber-100" },
  high:     { label: "Important", color: "text-red-700",    bg: "bg-red-100" },
}

const tabs = [
  { id: "overview",  label: "Diagnostic", icon: AlertCircle },
  { id: "routine",   label: "Routine",    icon: Sun },
  { id: "products",  label: "Produits",   icon: ShoppingBag },
  { id: "tips",      label: "Conseils",   icon: CheckCircle },
]

export default function ResultsPage() {
  const router = useRouter()
  const [analysis, setAnalysis] = useState<SkinAnalysis | null>(null)
  const [image, setImage] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    const storedResult = sessionStorage.getItem("skinAnalysisResult")
    const storedImage = sessionStorage.getItem("skinAnalysisImage")
    if (storedResult) {
      setAnalysis(JSON.parse(storedResult))
    } else {
      router.push("/analyze")
    }
    if (storedImage) setImage(storedImage)
  }, [router])

  if (!analysis) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-14 h-14 mx-auto rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
          <p className="mt-4 text-sm text-muted-foreground">Chargement des résultats...</p>
        </div>
      </div>
    )
  }

  const scoreColor = (v: number) =>
    v >= 80 ? "text-green-600" : v >= 60 ? "text-amber-600" : "text-red-500"

  return (
    <main className="min-h-screen bg-background pb-24 md:pb-8">

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-5">
          <div className="flex items-center justify-between h-16">
            <Button variant="ghost" size="sm" asChild className="rounded-full gap-2 pl-2">
              <Link href="/analyze">
                <ArrowLeft className="h-4 w-4" />
                <span className="text-sm hidden sm:inline">Nouvelle analyse</span>
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="font-serif font-bold text-foreground">GlowAI</span>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost" size="sm"
                className="rounded-full w-9 h-9 p-0"
                onClick={() => {
                  navigator.share?.({ title: "Mon analyse GlowAI", url: window.location.href })
                    ?? navigator.clipboard.writeText(window.location.href).then(() => toast("Lien copié !"))
                }}
              >
                <Share2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost" size="sm"
                className="rounded-full w-9 h-9 p-0"
                onClick={() => {
                  if (!image) return
                  const a = document.createElement("a")
                  a.href = image; a.download = "analyse-glowai.jpg"; a.click()
                }}
              >
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-5 py-6">

        {/* Hero Card — inspired by SOLE product detail */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-3xl border border-border overflow-hidden mb-6 shadow-sm"
        >
          <div className="grid sm:grid-cols-2">
            {/* Photo */}
            <div className="aspect-square sm:aspect-auto sm:min-h-[280px] bg-secondary relative overflow-hidden">
              {image ? (
                <img src={image} alt="Votre peau" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Sparkles className="w-16 h-16 text-primary/30" />
                </div>
              )}
              {/* Dot indicators like SOLE carousel */}
              <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
                {[0,1,2].map(i => (
                  <div key={i} className={`h-1.5 rounded-full transition-all ${i === 0 ? "w-5 bg-white" : "w-1.5 bg-white/50"}`} />
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Type de peau</p>
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-4xl">{skinTypeIcons[analysis.skinType.type] || "✨"}</span>
                  <div>
                    <h1 className="text-2xl font-serif font-bold text-foreground leading-tight">
                      {analysis.skinType.label || skinTypeLabels[analysis.skinType.type]}
                    </h1>
                    <span className="text-xs text-muted-foreground">
                      Confiance : {analysis.skinType.confidence}%
                    </span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {analysis.skinType.description}
                </p>
              </div>

              {/* Score — like SOLE price display */}
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1">Score global de santé</p>
                <div className="flex items-end gap-3">
                  <span className={`text-4xl font-bold ${scoreColor(analysis.scores.overall)}`}>
                    {analysis.scores.overall}
                  </span>
                  <span className="text-muted-foreground text-sm mb-1">/ 100</span>
                  <div className="flex-1 mb-1">
                    <Progress value={analysis.scores.overall} className="h-2" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Score pills row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { label: "Hydratation", value: analysis.scores.hydration, icon: Droplets },
            { label: "Élasticité",  value: analysis.scores.elasticity, icon: Zap },
            { label: "Texture",     value: analysis.scores.texture,    icon: Wind },
            { label: "Éclat",       value: analysis.scores.radiance,   icon: Flame },
          ].map(({ label, value, icon: Icon }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-2xl p-3 border border-border text-center"
            >
              <div className="w-8 h-8 bg-secondary rounded-xl flex items-center justify-center mx-auto mb-2">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <div className={`text-xl font-bold ${scoreColor(value)}`}>{value}</div>
              <div className="text-xs text-muted-foreground mt-0.5 leading-tight">{label}</div>
            </motion.div>
          ))}
        </div>

        {/* Tabs — inspired by SOLE "Description / How To Use / Ingredients" */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
          {/* Tab Bar */}
          <div className="flex border-b border-border overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium whitespace-nowrap transition-colors flex-1 justify-center ${
                  activeTab === tab.id
                    ? "text-foreground border-b-2 border-primary bg-secondary/30"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >

                {/* DIAGNOSTIC */}
                {activeTab === "overview" && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-serif font-bold text-foreground text-lg mb-3">Problèmes détectés</h2>
                      <div className="space-y-3">
                        {analysis.concerns.map((concern) => {
                          const cfg = severityConfig[concern.severity]
                          return (
                            <div key={concern.id} className="bg-secondary/50 rounded-xl p-4 flex items-start gap-3">
                              <span className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold ${cfg.bg} ${cfg.color}`}>
                                {cfg.label}
                              </span>
                              <div>
                                <p className="font-medium text-foreground text-sm">{concern.name}</p>
                                <p className="text-xs text-muted-foreground mt-0.5">{concern.description}</p>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    <div>
                      <h2 className="font-serif font-bold text-foreground text-lg mb-3">Analyse détaillée</h2>
                      <div className="space-y-3">
                        {[
                          { label: "Hydratation", value: analysis.scores.hydration },
                          { label: "Élasticité",  value: analysis.scores.elasticity },
                          { label: "Texture",     value: analysis.scores.texture },
                          { label: "Éclat",       value: analysis.scores.radiance },
                        ].map(({ label, value }) => (
                          <div key={label}>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-muted-foreground">{label}</span>
                              <span className={`font-semibold ${scoreColor(value)}`}>{value}/100</span>
                            </div>
                            <Progress value={value} className="h-2" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* ROUTINE */}
                {activeTab === "routine" && (
                  <div className="space-y-8">
                    {[
                      { title: "Routine du Matin", icon: Sun, steps: analysis.recommendations.morning, color: "bg-amber-50 text-amber-600" },
                      { title: "Routine du Soir",  icon: Moon, steps: analysis.recommendations.evening, color: "bg-indigo-50 text-indigo-600" },
                    ].map(({ title, icon: Icon, steps, color }) => (
                      <div key={title}>
                        <div className="flex items-center gap-3 mb-4">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${color}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <h2 className="font-serif font-bold text-foreground text-lg">{title}</h2>
                        </div>
                        <div className="space-y-3">
                          {steps.map((step, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.06 }}
                              className="flex items-start gap-4 bg-secondary/40 rounded-xl p-4"
                            >
                              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                                {step.step}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap mb-1">
                                  <span className="font-semibold text-foreground text-sm">{step.name}</span>
                                  <span className="text-xs border border-border rounded-full px-2 py-0.5 text-muted-foreground">{step.type}</span>
                                </div>
                                <p className="text-xs text-muted-foreground mb-2">{step.description}</p>
                                <div className="flex flex-wrap gap-1">
                                  {step.ingredients.map((ing, i) => (
                                    <span key={i} className="text-xs bg-card border border-border rounded-full px-2 py-0.5 text-foreground">
                                      {ing}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* PRODUCTS */}
                {activeTab === "products" && (
                  <div>
                    <h2 className="font-serif font-bold text-foreground text-lg mb-4">Produits recommandés</h2>
                    <div className="space-y-4">
                      {analysis.products.map((product, index) => (
                        <motion.div
                          key={product.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.07 }}
                          className="bg-secondary/40 rounded-2xl p-4 flex gap-4"
                        >
                          {/* Product icon placeholder */}
                          <div className="w-16 h-16 bg-card rounded-xl flex items-center justify-center shrink-0 border border-border">
                            <ShoppingBag className="w-6 h-6 text-primary/50" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <div>
                                <p className="font-semibold text-foreground text-sm leading-tight">{product.name}</p>
                                <p className="text-xs text-muted-foreground">{product.brand}</p>
                              </div>
                              <span className="text-base font-bold text-foreground shrink-0">{product.price}</span>
                            </div>
                            <span className="inline-block text-xs border border-border rounded-full px-2 py-0.5 text-muted-foreground mb-2">{product.type}</span>
                            <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{product.description}</p>
                            <div className="flex flex-wrap gap-1">
                              {product.keyIngredients.slice(0, 3).map((ing, i) => (
                                <span key={i} className="text-xs bg-primary/10 text-primary rounded-full px-2 py-0.5">
                                  {ing}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TIPS */}
                {activeTab === "tips" && (
                  <div>
                    <h2 className="font-serif font-bold text-foreground text-lg mb-4">Conseils personnalisés</h2>
                    <div className="space-y-3">
                      {analysis.tips.map((tip, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.06 }}
                          className="flex items-start gap-3 bg-secondary/40 rounded-xl p-4"
                        >
                          <div className="w-7 h-7 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                            <CheckCircle className="w-3.5 h-3.5 text-primary" />
                          </div>
                          <p className="text-sm text-foreground leading-relaxed">{tip}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom CTA — like SOLE's "Add to Cart" bar */}
        <div className="mt-6 bg-card border border-border rounded-3xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Envie de suivre vos progrès ?</p>
            <p className="font-semibold text-foreground text-sm">Refaites une analyse dans quelques semaines</p>
          </div>
          <Button asChild className="rounded-full px-6 shrink-0">
            <Link href="/analyze">
              Nouvelle analyse <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>

      </div>
    </main>
  )
}
