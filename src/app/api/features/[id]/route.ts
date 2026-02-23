import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET single feature
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const feature = await db.feature.findUnique({
      where: { id: params.id }
    })

    if (!feature) {
      return NextResponse.json(
        { error: 'Funcionalidad no encontrada' },
        { status: 404 }
      )
    }

    return NextResponse.json(feature)
  } catch (error) {
    console.error('Error fetching feature:', error)
    return NextResponse.json(
      { error: 'Error al obtener funcionalidad' },
      { status: 500 }
    )
  }
}

// PUT update feature
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { title, description, storyPoints, estimatedHours, actualHours, status, priority, aiEstimation } = body

    const feature = await db.feature.update({
      where: { id: params.id },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(storyPoints !== undefined && { storyPoints }),
        ...(estimatedHours !== undefined && { estimatedHours }),
        ...(actualHours !== undefined && { actualHours }),
        ...(status !== undefined && { status }),
        ...(priority !== undefined && { priority }),
        ...(aiEstimation !== undefined && { aiEstimation }),
      }
    })

    return NextResponse.json(feature)
  } catch (error) {
    console.error('Error updating feature:', error)
    return NextResponse.json(
      { error: 'Error al actualizar funcionalidad' },
      { status: 500 }
    )
  }
}

// DELETE feature
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.feature.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting feature:', error)
    return NextResponse.json(
      { error: 'Error al eliminar funcionalidad' },
      { status: 500 }
    )
  }
}
