import { NextRequest, NextResponse } from 'next/server'
import { DeviceService } from '@/lib/services/devices'

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const deviceService = new DeviceService()
    const snapshot = await deviceService.captureSnapshot(params.id)

    return NextResponse.json({ success: true, snapshot })
  } catch (error) {
    console.error('Capture error:', error)
    return NextResponse.json(
      { error: 'Failed to capture snapshot' },
      { status: 500 }
    )
  }
}
