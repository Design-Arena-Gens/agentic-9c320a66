import { NextRequest, NextResponse } from 'next/server'
import { MemoryService } from '@/lib/services/memory'

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const memoryService = new MemoryService()
    await memoryService.delete(params.id)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Memory delete error:', error)
    return NextResponse.json(
      { error: 'Failed to delete memory' },
      { status: 500 }
    )
  }
}
