import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET all features
export async function GET() {
  try {
    const features = await db.feature.findMany({
      orderBy: [
        { priority: 'asc' },
        { createdAt: 'desc' }
      ]
    })

    return NextResponse.json(features)
  } catch (error) {
    console.error('Error fetching features:', error)
    return NextResponse.json(
      { error: 'Error al obtener funcionalidades' },
      { status: 500 }
    )
  }
}

// POST create new feature
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, storyPoints, estimatedHours, priority, status } = body

    if (!title) {
      return NextResponse.json(
        { error: 'El título es requerido' },
        { status: 400 }
      )
    }

    const feature = await db.feature.create({
      data: {
        title,
        description,
        storyPoints: storyPoints || 3,
        estimatedHours: estimatedHours || 4.5,
        priority: priority || 'medium',
        status: status || 'backlog',
      }
    })

    return NextResponse.json(feature, { status: 201 })
  } catch (error) {
    console.error('Error creating feature:', error)
    return NextResponse.json(
      { error: 'Error al crear funcionalidad' },
      { status: 500 }
    )
  }
}