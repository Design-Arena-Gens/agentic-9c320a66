import { NextRequest, NextResponse } from 'next/server'
import { DeviceService } from '@/lib/services/devices'

export async function GET(req: NextRequest) {
  try {
    const deviceService = new DeviceService()
    const devices = await deviceService.list()
    return NextResponse.json({ devices })
  } catch (error) {
    console.error('Device list error:', error)
    return NextResponse.json({ devices: [] })
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json()
    const deviceService = new DeviceService()
    const device = await deviceService.add(data)

    return NextResponse.json({ success: true, device })
  } catch (error) {
    console.error('Device add error:', error)
    return NextResponse.json(
      { error: 'Failed to add device' },
      { status: 500 }
    )
  }
}
