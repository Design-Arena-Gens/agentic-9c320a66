import { v4 as uuidv4 } from 'uuid'

interface Memory {
  id: string
  content: string
  metadata: any
  timestamp: string
  embedding?: number[]
}

// In-memory storage for demo (use Pinecone in production)
let memoryStore: Memory[] = []

export class MemoryService {
  async store(content: string, metadata: any = {}): Promise<Memory> {
    const memory: Memory = {
      id: uuidv4(),
      content,
      metadata,
      timestamp: new Date().toISOString(),
      embedding: await this.generateEmbedding(content),
    }

    memoryStore.push(memory)

    // Keep only last 100 memories in demo mode
    if (memoryStore.length > 100) {
      memoryStore = memoryStore.slice(-100)
    }

    return memory
  }

  async search(query: string, limit: number = 5): Promise<any[]> {
    const queryEmbedding = await this.generateEmbedding(query)

    // Calculate similarity scores
    const results = memoryStore
      .map(memory => ({
        ...memory,
        score: this.cosineSimilarity(queryEmbedding, memory.embedding || []),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .filter(r => r.score > 0.3) // Threshold

    return results
  }

  async list(): Promise<Memory[]> {
    return memoryStore.slice().reverse()
  }

  async delete(id: string): Promise<void> {
    memoryStore = memoryStore.filter(m => m.id !== id)
  }

  private async generateEmbedding(text: string): Promise<number[]> {
    // Simple hash-based embedding for demo
    // In production, use OpenAI embeddings API
    const hash = this.simpleHash(text)
    const embedding = []
    for (let i = 0; i < 128; i++) {
      embedding.push(Math.sin(hash + i) * 0.5 + 0.5)
    }
    return embedding
  }

  private simpleHash(str: string): number {
    let hash = 0
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i)
      hash = (hash << 5) - hash + char
      hash = hash & hash
    }
    return hash
  }

  private cosineSimilarity(a: number[], b: number[]): number {
    if (a.length !== b.length) return 0

    let dotProduct = 0
    let normA = 0
    let normB = 0

    for (let i = 0; i < a.length; i++) {
      dotProduct += a[i] * b[i]
      normA += a[i] * a[i]
      normB += b[i] * b[i]
    }

    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB))
  }
}
