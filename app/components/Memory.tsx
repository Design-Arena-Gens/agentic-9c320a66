'use client'

import { useState, useEffect } from 'react'

interface MemoryItem {
  id: string
  content: string
  metadata: any
  timestamp: string
  score?: number
}

export default function Memory() {
  const [memories, setMemories] = useState<MemoryItem[]>([])
  const [query, setQuery] = useState('')
  const [newMemory, setNewMemory] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadMemories()
  }, [])

  const loadMemories = async () => {
    try {
      const response = await fetch('/api/memory')
      const data = await response.json()
      setMemories(data.memories || [])
    } catch (error) {
      console.error('Failed to load memories:', error)
    }
  }

  const handleSearch = async () => {
    if (!query.trim()) {
      loadMemories()
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/memory/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      })
      const data = await response.json()
      setMemories(data.results || [])
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddMemory = async () => {
    if (!newMemory.trim()) return

    setLoading(true)
    try {
      await fetch('/api/memory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newMemory }),
      })
      setNewMemory('')
      loadMemories()
    } catch (error) {
      console.error('Failed to add memory:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteMemory = async (id: string) => {
    try {
      await fetch(`/api/memory/${id}`, { method: 'DELETE' })
      loadMemories()
    } catch (error) {
      console.error('Failed to delete memory:', error)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Persistent Memory</h2>
        <p className="text-gray-300 mb-6">
          Store and retrieve context using vector embeddings (Pinecone).
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Search Memories</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search for context (e.g., 'gate welding specs')..."
              className="flex-1 bg-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium"
            >
              Search
            </button>
          </div>
        </div>

        <div className="bg-gray-700/50 rounded-lg p-4">
          <label className="block text-sm font-medium mb-2">Add New Memory</label>
          <div className="flex gap-2">
            <textarea
              value={newMemory}
              onChange={(e) => setNewMemory(e.target.value)}
              placeholder="Enter information to remember (e.g., 'Gate welding specs: 3/16 inch welds, 6 inch spacing')..."
              rows={3}
              className="flex-1 bg-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>
          <button
            onClick={handleAddMemory}
            disabled={loading || !newMemory.trim()}
            className="mt-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium"
          >
            Save Memory
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">
          Stored Memories ({memories.length})
        </h3>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {memories.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              <p className="text-4xl mb-2">🧠</p>
              <p>No memories stored yet</p>
            </div>
          ) : (
            memories.map(memory => (
              <div key={memory.id} className="bg-gray-700 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-gray-100 flex-1">{memory.content}</p>
                  <button
                    onClick={() => handleDeleteMemory(memory.id)}
                    className="text-red-400 hover:text-red-300 ml-4"
                  >
                    🗑️
                  </button>
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>{new Date(memory.timestamp).toLocaleString()}</span>
                  {memory.score && (
                    <span className="bg-blue-500/30 px-2 py-1 rounded">
                      Relevance: {(memory.score * 100).toFixed(0)}%
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="bg-purple-500/20 border border-purple-500 rounded-lg p-4">
        <h3 className="font-semibold mb-2">💡 Memory Use Cases</h3>
        <ul className="text-sm text-gray-300 space-y-1">
          <li>• Store fabrication specifications and standards</li>
          <li>• Remember customer preferences and requirements</li>
          <li>• Keep track of supplier contact information</li>
          <li>• Save frequently used calculations and formulas</li>
        </ul>
      </div>
    </div>
  )
}
