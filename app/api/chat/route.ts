import { NextRequest, NextResponse } from 'next/server'
import { MemoryService } from '@/lib/services/memory'
import { OpenAI } from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'demo-mode',
})

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json()

    // Search for relevant memories
    let context = ''
    try {
      const memoryService = new MemoryService()
      const relevantMemories = await memoryService.search(message, 3)
      if (relevantMemories.length > 0) {
        context = '\n\nRelevant context from memory:\n' +
          relevantMemories.map(m => `- ${m.content}`).join('\n')
      }
    } catch (error) {
      console.log('Memory search skipped:', error)
    }

    // Generate response
    let response = ''

    if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'demo-mode') {
      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are Helybot, an intelligent assistant for fabrication and operations. You help with gate welding specs, steel prices, supplier management, and shop operations.${context}`,
          },
          ...history.map((msg: any) => ({
            role: msg.role,
            content: msg.content,
          })),
          { role: 'user', content: message },
        ],
        temperature: 0.7,
        max_tokens: 500,
      })

      response = completion.choices[0]?.message?.content || 'I apologize, but I could not generate a response.'
    } else {
      // Demo mode responses
      const demoResponses: Record<string, string> = {
        'gate welding': 'For standard gate fabrication, I recommend 3/16 inch welds with 6 inch spacing. Use E7018 electrodes for structural integrity. Always check local building codes.',
        'steel price': 'Current steel prices (demo data): Hot-rolled steel: $850/ton, Cold-rolled: $1,100/ton. Prices updated daily from market APIs.',
        'remind': 'I\'ll store that in memory. You can recall this information anytime by asking me about it.',
        'schedule': 'I can help you manage your fabrication schedule. Use the Alerts tab to set up automated reminders.',
      }

      const lowerMessage = message.toLowerCase()
      response = Object.entries(demoResponses).find(([key]) => lowerMessage.includes(key))?.[1] ||
        `I understand you're asking about: "${message}". As Helybot, I can help with:\n\n• Gate welding specifications\n• Steel price monitoring\n• Supplier management\n• Fabrication scheduling\n• On-site monitoring\n\nTry asking about gate welding specs, steel prices, or setting up alerts!${context}`
    }

    // Store interaction in memory
    try {
      const memoryService = new MemoryService()
      await memoryService.store(`User asked: ${message}. Response: ${response}`)
    } catch (error) {
      console.log('Memory storage skipped:', error)
    }

    return NextResponse.json({ response })
  } catch (error) {
    console.error('Chat error:', error)
    return NextResponse.json(
      { error: 'Failed to process chat message' },
      { status: 500 }
    )
  }
}
