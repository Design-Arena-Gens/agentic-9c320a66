import { NextRequest, NextResponse } from 'next/server'
import { DeviceService } from '@/lib/services/devices'

export async function GET(req: NextRequest) {
  try {
    const deviceService = new DeviceService()
    const snapshots = await deviceService.getSnapshots()
    return NextResponse.json({ snapshots })
  } catch (error) {
    console.error('Snapshots list error:', error)
    return NextResponse.json({ snapshots: [] })
  }
}
