import { NextRequest, NextResponse } from 'next/server'
import { MemoryService } from '@/lib/services/memory'

export async function GET(req: NextRequest) {
  try {
    const memoryService = new MemoryService()
    const memories = await memoryService.list()
    return NextResponse.json({ memories })
  } catch (error) {
    console.error('Memory list error:', error)
    return NextResponse.json({ memories: [] })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { content } = await req.json()

    if (!content || !content.trim()) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      )
    }

    const memoryService = new MemoryService()
    const memory = await memoryService.store(content)

    return NextResponse.json({ success: true, memory })
  } catch (error) {
    console.error('Memory store error:', error)
    return NextResponse.json(
      { error: 'Failed to store memory' },
      { status: 500 }
    )
  }
}
