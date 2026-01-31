'use client'

import { useState } from 'react'

export default function BrowserControl() {
  const [url, setUrl] = useState('')
  const [action, setAction] = useState<'scrape' | 'fill' | 'screenshot'>('scrape')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<Record<string, string>>({})

  const handleExecute = async () => {
    if (!url.trim()) return

    setLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/browser', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, action, formData }),
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error('Browser action error:', error)
      setResult({ error: 'Failed to execute browser action' })
    } finally {
      setLoading(false)
    }
  }

  const handleAddFormField = () => {
    const fieldName = prompt('Enter field name (e.g., email, password):')
    if (fieldName) {
      setFormData({ ...formData, [fieldName]: '' })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Browser Control</h2>
        <p className="text-gray-300 mb-6">
          Use Puppeteer to scrape websites, fill forms, and capture screenshots.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Target URL</label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Action</label>
          <div className="flex gap-2">
            {[
              { value: 'scrape', label: 'Scrape Data', icon: '📊' },
              { value: 'fill', label: 'Fill Form', icon: '📝' },
              { value: 'screenshot', label: 'Screenshot', icon: '📸' },
            ].map(({ value, label, icon }) => (
              <button
                key={value}
                onClick={() => setAction(value as any)}
                className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
                  action === value
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                <span className="mr-2">{icon}</span>
                {label}
              </button>
            ))}
          </div>
        </div>

        {action === 'fill' && (
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium">Form Fields</label>
              <button
                onClick={handleAddFormField}
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                + Add Field
              </button>
            </div>
            <div className="space-y-2">
              {Object.keys(formData).map(field => (
                <div key={field} className="flex gap-2">
                  <input
                    type="text"
                    value={field}
                    disabled
                    className="w-1/3 bg-gray-600 text-gray-300 rounded px-3 py-2"
                  />
                  <input
                    type="text"
                    value={formData[field]}
                    onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                    placeholder="Value"
                    className="flex-1 bg-gray-700 text-white rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={() => {
                      const { [field]: _, ...rest } = formData
                      setFormData(rest)
                    }}
                    className="px-3 py-2 bg-red-500 hover:bg-red-600 rounded"
                  >
                    🗑️
                  </button>
                </div>
              ))}
              {Object.keys(formData).length === 0 && (
                <p className="text-sm text-gray-400">No form fields added yet</p>
              )}
            </div>
          </div>
        )}

        <button
          onClick={handleExecute}
          disabled={loading || !url.trim()}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 text-white py-3 rounded-lg font-medium transition-colors"
        >
          {loading ? 'Executing...' : 'Execute'}
        </button>
      </div>

      {result && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-3">Result</h3>
          <div className="bg-gray-900 rounded-lg p-4 max-h-96 overflow-auto">
            {result.screenshot ? (
              <img src={result.screenshot} alt="Screenshot" className="max-w-full" />
            ) : (
              <pre className="text-sm text-gray-300 whitespace-pre-wrap">
                {JSON.stringify(result, null, 2)}
              </pre>
            )}
          </div>
        </div>
      )}

      <div className="mt-6 bg-blue-500/20 border border-blue-500 rounded-lg p-4">
        <h3 className="font-semibold mb-2">💡 Example Use Cases</h3>
        <ul className="text-sm text-gray-300 space-y-1">
          <li>• Check supplier prices on vendor websites</li>
          <li>• Monitor steel market prices in real-time</li>
          <li>• Fill out recurring forms automatically</li>
          <li>• Capture visual evidence of website changes</li>
        </ul>
      </div>
    </div>
  )
}
