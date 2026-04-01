import { generateObject } from "ai"
import { openai } from "@ai-sdk/openai"
import { z } from "zod"

const skinAnalysisSchema = z.object({
  skinType: z.object({
    type: z.enum(["dry", "oily", "combination", "normal", "sensitive"]),
    label: z.string(),
    description: z.string(),
    confidence: z.number().min(0).max(100),
  }),
  concerns: z.array(z.object({
    id: z.string(),
    name: z.string(),
    severity: z.enum(["low", "moderate", "high"]),
    description: z.string(),
  })),
  scores: z.object({
    hydration: z.number().min(0).max(100),
    elasticity: z.number().min(0).max(100),
    texture: z.number().min(0).max(100),
    radiance: z.number().min(0).max(100),
    overall: z.number().min(0).max(100),
  }),
  recommendations: z.object({
    morning: z.array(z.object({
      step: z.number(),
      name: z.string(),
      type: z.string(),
      description: z.string(),
      ingredients: z.array(z.string()),
    })),
    evening: z.array(z.object({
      step: z.number(),
      name: z.string(),
      type: z.string(),
      description: z.string(),
      ingredients: z.array(z.string()),
    })),
  }),
  products: z.array(z.object({
    id: z.string(),
    name: z.string(),
    brand: z.string(),
    type: z.string(),
    price: z.string(),
    description: z.string(),
    benefits: z.array(z.string()),
    keyIngredients: z.array(z.string()),
    skinTypes: z.array(z.string()),
  })),
  tips: z.array(z.string()),
})

export async function POST(req: Request) {
  try {
    const { image } = await req.json()

    if (!image) {
      return Response.json({ error: "Image requise" }, { status: 400 })
    }

    // Extract base64 data from data URL
    const base64Data = image.split(",")[1] || image

    const result = await generateObject({
      model: openai("gpt-4o"),
      schema: skinAnalysisSchema,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Tu es un expert dermatologue et conseiller en soins de la peau. Analyse cette image du visage et fournis un diagnostic complet.

INSTRUCTIONS IMPORTANTES:
1. Identifie le type de peau (seche, grasse, mixte, normale, sensible)
2. Detecte les problemes de peau visibles (acne, rides, taches, pores dilates, rougeurs, etc.)
3. Evalue les scores de sante de la peau (hydratation, elasticite, texture, eclat)
4. Recommande une routine matin et soir adaptee
5. Suggere des produits specifiques avec leurs ingredients cles
6. Donne des conseils personnalises

Pour les produits, suggere des marques connues comme:
- CeraVe, La Roche-Posay, Niacinamide The Ordinary, Paula's Choice, Vichy, Avene, SVR, Bioderma, Neutrogena

Pour les types de peau, utilise:
- "dry" pour peau seche
- "oily" pour peau grasse
- "combination" pour peau mixte
- "normal" pour peau normale
- "sensitive" pour peau sensible

Reponds en francais pour les descriptions mais utilise les valeurs enum en anglais.`,
            },
            {
              type: "image",
              image: base64Data,
            },
          ],
        },
      ],
    })

    return Response.json(result.object)
  } catch (error) {
    console.error("Skin analysis error:", error)
    return Response.json(
      { error: "Erreur lors de l'analyse. Veuillez reessayer." },
      { status: 500 }
    )
  }
}
