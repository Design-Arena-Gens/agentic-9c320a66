import { NextRequest, NextResponse } from 'next/server'
import { DeviceService } from '@/lib/services/devices'

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { message } = await req.json()
    const deviceService = new DeviceService()
    await deviceService.sendNotification(params.id, message)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Notification error:', error)
    return NextResponse.json(
      { error: 'Failed to send notification' },
      { status: 500 }
    )
  }
}
