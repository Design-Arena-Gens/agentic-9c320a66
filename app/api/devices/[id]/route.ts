import { NextRequest, NextResponse } from 'next/server'
import { DeviceService } from '@/lib/services/devices'

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const deviceService = new DeviceService()
    await deviceService.remove(params.id)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Device delete error:', error)
    return NextResponse.json(
      { error: 'Failed to delete device' },
      { status: 500 }
    )
  }
}
