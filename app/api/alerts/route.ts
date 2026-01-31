import { NextRequest, NextResponse } from 'next/server'
import { AlertService } from '@/lib/services/alerts'

export async function GET(req: NextRequest) {
  try {
    const alertService = new AlertService()
    const alerts = await alertService.list()
    return NextResponse.json({ alerts })
  } catch (error) {
    console.error('Alert list error:', error)
    return NextResponse.json({ alerts: [] })
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json()

    const alertService = new AlertService()
    const alert = await alertService.create(data)

    return NextResponse.json({ success: true, alert })
  } catch (error) {
    console.error('Alert create error:', error)
    return NextResponse.json(
      { error: 'Failed to create alert' },
      { status: 500 }
    )
  }
}
