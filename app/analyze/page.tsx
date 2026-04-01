"use client"

import { useState, useRef, useCallback } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Camera, Upload, Sparkles, X, Loader2, Bell, CheckCircle } from "lucide-react"
import { toast } from "sonner"
import { motion, AnimatePresence, type Variants } from "framer-motion"

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const itemVariants: Variants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } },
}

const tips = [
  "Bonne lumière naturelle, face à une fenêtre",
  "Visage centré, sans lunettes ni maquillage",
  "Front dégagé, expression neutre",
  "Photo nette, sans filtre ni retouche",
]

export default function AnalyzePage() {
  const router = useRouter()
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [mode, setMode] = useState<"select" | "camera" | "preview">("select")
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)

  // Callback ref: fires the instant the <video> mounts in the DOM
  const videoCallbackRef = useCallback((node: HTMLVideoElement | null) => {
    videoRef.current = node
    if (node && stream) {
      node.srcObject = stream
    }
  }, [stream])

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } }
      })
      setStream(mediaStream)
      setMode("camera")
    } catch {
      toast.error("Impossible d'accéder à la caméra. Veuillez autoriser l'accès.")
    }
  }, [])

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
    }
  }, [stream])

  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.drawImage(video, 0, 0)
        const imageData = canvas.toDataURL("image/jpeg", 0.9)
        setCapturedImage(imageData)
        stopCamera()
        setMode("preview")
      }
    }
  }, [stopCamera])

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("Veuillez sélectionner une image valide")
        return
      }
      const reader = new FileReader()
      reader.onload = (event) => {
        setCapturedImage(event.target?.result as string)
        setMode("preview")
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const compressImage = useCallback((dataUrl: string, maxWidth = 800): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement("canvas")
        const scale = Math.min(1, maxWidth / img.width)
        canvas.width = img.width * scale
        canvas.height = img.height * scale
        canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL("image/jpeg", 0.7))
      }
      img.src = dataUrl
    })
  }, [])

  const analyzeImage = useCallback(async () => {
    if (!capturedImage) return
    setIsAnalyzing(true)
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: capturedImage })
      })
      if (!response.ok) throw new Error("Erreur lors de l'analyse")
      const result = await response.json()
      const thumbnail = await compressImage(capturedImage)
      try {
        sessionStorage.setItem("skinAnalysisResult", JSON.stringify(result))
        sessionStorage.setItem("skinAnalysisImage", thumbnail)
      } catch {
        sessionStorage.setItem("skinAnalysisResult", JSON.stringify(result))
      }
      router.push("/results")
    } catch {
      toast.error("Une erreur est survenue lors de l'analyse. Veuillez réessayer.")
      setIsAnalyzing(false)
    }
  }, [capturedImage, compressImage, router])

  const reset = useCallback(() => {
    stopCamera()
    setCapturedImage(null)
    setMode("select")
  }, [stopCamera])

  return (
    <main className="min-h-screen bg-background pb-24 md:pb-0">

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-xl mx-auto px-5">
          <div className="flex items-center justify-between h-16">
            <Button variant="ghost" size="sm" asChild className="rounded-full gap-2 pl-2">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                <span className="text-sm">Retour</span>
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="font-serif font-bold text-foreground">GlowAI</span>
            </div>
            <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-accent/50 transition-colors">
              <Bell className="h-4 w-4 text-foreground" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-xl mx-auto px-5 py-8">

        {/* Title */}
        <div className="mb-8">
          <h1 className="text-2xl font-serif font-bold text-foreground">Analysez votre peau</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Prenez ou téléchargez une photo pour obtenir votre diagnostic
          </p>
        </div>

        <AnimatePresence mode="wait">

          {/* Select Mode */}
          {mode === "select" && (
            <motion.div
              key="select"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -16 }}
              className="space-y-4"
            >
              {/* Camera option */}
              <motion.button
                variants={itemVariants}
                whileHover={{ x: 4, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                whileTap={{ scale: 0.98 }}
                onClick={startCamera}
                className="w-full bg-card border border-border rounded-2xl p-6 flex items-center gap-5 hover:border-primary/50 transition-all group text-left"
              >
                <motion.div
                  whileHover={{ rotate: -8, scale: 1.08 }}
                  className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shrink-0"
                >
                  <Camera className="w-7 h-7 text-primary-foreground" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-base">Prendre une photo</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">Utilisez votre caméra en temps réel</p>
                </div>
                <ArrowLeft className="w-4 h-4 text-muted-foreground rotate-180 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              {/* Upload option */}
              <motion.button
                variants={itemVariants}
                whileHover={{ x: 4, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => fileInputRef.current?.click()}
                className="w-full bg-card border border-border rounded-2xl p-6 flex items-center gap-5 hover:border-primary/50 transition-all group text-left"
              >
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center shrink-0"
                >
                  <Upload className="w-7 h-7 text-primary" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-base">Télécharger une image</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">Sélectionnez depuis votre appareil</p>
                </div>
                <ArrowLeft className="w-4 h-4 text-muted-foreground rotate-180 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileUpload}
              />

              {/* Tips */}
              <motion.div variants={itemVariants} className="mt-8">
                <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
                  Conseils pour un meilleur résultat
                </p>
                <div className="space-y-2">
                  {tips.map((tip, i) => (
                    <motion.div
                      key={i}
                      variants={itemVariants}
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-3 bg-card rounded-xl px-4 py-3 border border-border"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                        className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center shrink-0"
                      >
                        <CheckCircle className="w-3 h-3 text-primary" />
                      </motion.div>
                      <p className="text-sm text-muted-foreground">{tip}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Camera Mode */}
          {mode === "camera" && (
            <motion.div
              key="camera"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25 }}
            >
              <div className="bg-card rounded-2xl overflow-hidden border border-border">
                <div className="relative aspect-[3/4] bg-foreground/5">
                  <video
                    ref={videoCallbackRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  {/* Oval guide overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-52 h-64 border-2 border-white/60 rounded-full" />
                  </div>
                  <div className="absolute top-4 left-0 right-0 text-center">
                    <span className="bg-black/40 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">
                      Centrez votre visage
                    </span>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-center gap-4 bg-card">
                  <Button variant="outline" onClick={reset} className="rounded-full">
                    <X className="mr-2 h-4 w-4" /> Annuler
                  </Button>
                  <Button size="lg" onClick={capturePhoto} className="rounded-full px-8">
                    <Camera className="mr-2 h-5 w-5" /> Capturer
                  </Button>
                </div>
              </div>
              <canvas ref={canvasRef} className="hidden" />
            </motion.div>
          )}

          {/* Preview Mode */}
          {mode === "preview" && capturedImage && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25 }}
            >
              <div className="bg-card rounded-2xl overflow-hidden border border-border">
                <div className="relative aspect-[3/4] bg-foreground/5">
                  <img
                    src={capturedImage}
                    alt="Votre photo"
                    className="w-full h-full object-cover"
                  />
                  {isAnalyzing && (
                    <div className="absolute inset-0 bg-background/85 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                      <div className="relative w-20 h-20">
                        <div className="w-20 h-20 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                        <Sparkles className="absolute inset-0 m-auto w-7 h-7 text-primary" />
                      </div>
                      <div className="text-center">
                        <p className="font-semibold text-foreground">Analyse en cours...</p>
                        <p className="text-sm text-muted-foreground mt-1">GPT-4o examine votre peau</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Price-style info bar (inspired by SOLE) */}
                <div className="p-4 border-t border-border flex items-center justify-between bg-card">
                  <div>
                    <p className="text-xs text-muted-foreground">Analyse</p>
                    <p className="text-xl font-bold text-foreground">Gratuite</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="outline" onClick={reset} disabled={isAnalyzing} className="rounded-full">
                      <X className="mr-2 h-4 w-4" /> Reprendre
                    </Button>
                    <Button size="lg" onClick={analyzeImage} disabled={isAnalyzing} className="rounded-full px-6">
                      {isAnalyzing ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyse...</>
                      ) : (
                        <><Sparkles className="mr-2 h-4 w-4" /> Analyser</>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </main>
  )
}
