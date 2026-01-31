import { NextRequest } from 'next/server'

export const runtime = 'edge'

export async function GET(req: NextRequest) {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      // Send initial connection message
      const data = {
        message: 'Connected to Helybot notifications',
        timestamp: new Date().toISOString(),
      }
      controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`))

      // Simulate periodic notifications
      const interval = setInterval(() => {
        const notifications = [
          'Steel prices updated - Check alerts',
          'New supplier quote available',
          'Fabrication schedule reminder',
          'Camera snapshot captured',
        ]

        const notification = {
          message: notifications[Math.floor(Math.random() * notifications.length)],
          timestamp: new Date().toISOString(),
        }

        try {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(notification)}\n\n`))
        } catch (error) {
          clearInterval(interval)
        }
      }, 30000) // Every 30 seconds

      // Clean up on close
      req.signal.addEventListener('abort', () => {
        clearInterval(interval)
        controller.close()
      })
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  })
}
