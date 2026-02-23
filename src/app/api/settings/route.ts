import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET project settings
export async function GET() {
  try {
    let settings = await db.projectSettings.findFirst()

    if (!settings) {
      settings = await db.projectSettings.create({
        data: {
          projectName: 'Mi Proyecto SXP',
          hourlyRate: 50,
          pointToHourRatio: 1.5,
        }
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error('Error fetching settings:', error)
    return NextResponse.json(
      { error: 'Error al obtener configuraciones' },
      { status: 500 }
    )
  }
}

// PUT update settings
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { projectName, hourlyRate, pointToHourRatio } = body

    let settings = await db.projectSettings.findFirst()

    if (!settings) {
      settings = await db.projectSettings.create({
        data: {
          projectName: projectName || 'Mi Proyecto SXP',
          hourlyRate: hourlyRate || 50,
          pointToHourRatio: pointToHourRatio || 1.5,
        }
      })
    } else {
      settings = await db.projectSettings.update({
        where: { id: settings.id },
        data: {
          ...(projectName !== undefined && { projectName }),
          ...(hourlyRate !== undefined && { hourlyRate }),
          ...(pointToHourRatio !== undefined && { pointToHourRatio }),
        }
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error('Error updating settings:', error)
    return NextResponse.json(
      { error: 'Error al actualizar configuraciones' },
      { status: 500 }
    )
  }
}
