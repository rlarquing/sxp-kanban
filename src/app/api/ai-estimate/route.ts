import { NextRequest, NextResponse } from 'next/server'
import { LLM } from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, currentStoryPoints, currentEstimatedHours } = body

    if (!title) {
      return NextResponse.json(
        { error: 'El título es requerido' },
        { status: 400 }
      )
    }

    const llm = new LLM({
      apiKey: process.env.ZAI_API_KEY || '',
    })

    const prompt = `Actúa como un experto en estimación de proyectos de software utilizando la metodología SXP (eXtreme Programming) y Story Points.

Analiza la siguiente funcionalidad y proporciona una estimación detallada:

**Título:** ${title}
**Descripción:** ${description || 'Sin descripción'}
**Story Points actuales:** ${currentStoryPoints}
**Horas estimadas actuales:** ${currentEstimatedHours}

Tu tarea:
1. Analiza la complejidad técnica, el esfuerzo requerido y los riesgos
2. Sugiere Story Points más precisos (escala Fibonacci: 1, 2, 3, 5, 8, 13)
3. Suggest horas estimadas realistas
4. Proporciona una justificación detallada de tu estimación
5. Menciona posibles riesgos o consideraciones adicionales

Responde en español y usa el siguiente formato:

**Story Points Recomendados:** [número]
**Horas Estimadas Recomendadas:** [número en horas]
**Justificación:**
[Explicación detallada de tu análisis]

**Riesgos y Consideraciones:**
- [Riesgo 1]
- [Riesgo 2]
- ...

**Consejos SXP:**
- [Consejo relevante sobre XP]`

    const response = await llm.chat({
      messages: [
        {
          role: 'system',
          content: 'Eres un experto en estimación ágil de proyectos de software, especializado en eXtreme Programming (XP) y Story Points. Proporcionas estimaciones precisas y justificadas.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'gpt-4o-mini',
    })

    const suggestion = response.choices[0]?.message?.content || 'No se pudo generar una estimación.'

    return NextResponse.json({ suggestion })
  } catch (error) {
    console.error('Error en estimación AI:', error)
    return NextResponse.json(
      { error: 'Error al procesar la estimación con IA' },
      { status: 500 }
    )
  }
}
