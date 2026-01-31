import { NextRequest, NextResponse } from 'next/server'
import { AlertService } from '@/lib/services/alerts'

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const data = await req.json()
    const alertService = new AlertService()
    const alert = await alertService.update(params.id, data)

    return NextResponse.json({ success: true, alert })
  } catch (error) {
    console.error('Alert update error:', error)
    return NextResponse.json(
      { error: 'Failed to update alert' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const alertService = new AlertService()
    await alertService.delete(params.id)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Alert delete error:', error)
    return NextResponse.json(
      { error: 'Failed to delete alert' },
      { status: 500 }
    )
  }
}
