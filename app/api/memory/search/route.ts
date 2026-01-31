import { NextRequest, NextResponse } from 'next/server'
import { MemoryService } from '@/lib/services/memory'

export async function POST(req: NextRequest) {
  try {
    const { query, limit = 5 } = await req.json()

    if (!query || !query.trim()) {
      return NextResponse.json(
        { error: 'Query is required' },
        { status: 400 }
      )
    }

    const memoryService = new MemoryService()
    const results = await memoryService.search(query, limit)

    return NextResponse.json({ results })
  } catch (error) {
    console.error('Memory search error:', error)
    return NextResponse.json(
      { error: 'Failed to search memories' },
      { status: 500 }
    )
  }
}
