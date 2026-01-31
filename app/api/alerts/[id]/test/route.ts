import { NextRequest, NextResponse } from 'next/server'
import { AlertService } from '@/lib/services/alerts'

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const alertService = new AlertService()
    await alertService.test(params.id)

    return NextResponse.json({ success: true, message: 'Test alert sent' })
  } catch (error) {
    console.error('Alert test error:', error)
    return NextResponse.json(
      { error: 'Failed to test alert' },
      { status: 500 }
    )
  }
}
