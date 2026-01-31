'use client'

import { useState, useEffect } from 'react'

interface Alert {
  id: string
  name: string
  condition: string
  active: boolean
  lastTriggered?: string
  schedule?: string
}

export default function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    condition: 'price_drop',
    threshold: '',
    schedule: '0 9 * * *',
  })

  useEffect(() => {
    loadAlerts()
  }, [])

  const loadAlerts = async () => {
    try {
      const response = await fetch('/api/alerts')
      const data = await response.json()
      setAlerts(data.alerts || [])
    } catch (error) {
      console.error('Failed to load alerts:', error)
    }
  }

  const handleCreateAlert = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      setShowForm(false)
      setFormData({ name: '', condition: 'price_drop', threshold: '', schedule: '0 9 * * *' })
      loadAlerts()
    } catch (error) {
      console.error('Failed to create alert:', error)
    }
  }

  const handleToggleAlert = async (id: string, active: boolean) => {
    try {
      await fetch(`/api/alerts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active }),
      })
      loadAlerts()
    } catch (error) {
      console.error('Failed to toggle alert:', error)
    }
  }

  const handleDeleteAlert = async (id: string) => {
    try {
      await fetch(`/api/alerts/${id}`, { method: 'DELETE' })
      loadAlerts()
    } catch (error) {
      console.error('Failed to delete alert:', error)
    }
  }

  const handleTestAlert = async (id: string) => {
    try {
      await fetch(`/api/alerts/${id}/test`, { method: 'POST' })
      alert('Test notification sent!')
    } catch (error) {
      console.error('Failed to test alert:', error)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold mb-2">Proactive Alerts</h2>
          <p className="text-gray-300">
            Set up automated notifications for price changes, schedules, and more.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium"
        >
          {showForm ? 'Cancel' : '+ New Alert'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreateAlert} className="bg-gray-700 rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Alert Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Steel Price Alert"
              required
              className="w-full bg-gray-600 text-white rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Condition Type</label>
            <select
              value={formData.condition}
              onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
              className="w-full bg-gray-600 text-white rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="price_drop">Price Drop</option>
              <option value="price_increase">Price Increase</option>
              <option value="inventory_low">Inventory Low</option>
              <option value="schedule">Scheduled Check</option>
              <option value="custom">Custom Condition</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Threshold/Details</label>
            <input
              type="text"
              value={formData.threshold}
              onChange={(e) => setFormData({ ...formData, threshold: e.target.value })}
              placeholder="e.g., 10% or $50"
              required
              className="w-full bg-gray-600 text-white rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Schedule (Cron)</label>
            <input
              type="text"
              value={formData.schedule}
              onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
              placeholder="0 9 * * * (9 AM daily)"
              className="w-full bg-gray-600 text-white rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-400 mt-1">
              Format: minute hour day month weekday
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-medium"
          >
            Create Alert
          </button>
        </form>
      )}

      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Active Alerts ({alerts.filter(a => a.active).length})</h3>
        {alerts.length === 0 ? (
          <div className="text-center text-gray-400 py-8 bg-gray-700/50 rounded-lg">
            <p className="text-4xl mb-2">🔔</p>
            <p>No alerts configured yet</p>
          </div>
        ) : (
          alerts.map(alert => (
            <div key={alert.id} className="bg-gray-700 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-semibold text-lg">{alert.name}</h4>
                  <p className="text-sm text-gray-300">
                    Condition: {alert.condition}
                  </p>
                  {alert.schedule && (
                    <p className="text-xs text-gray-400 mt-1">
                      Schedule: {alert.schedule}
                    </p>
                  )}
                  {alert.lastTriggered && (
                    <p className="text-xs text-gray-400">
                      Last triggered: {new Date(alert.lastTriggered).toLocaleString()}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleToggleAlert(alert.id, !alert.active)}
                    className={`px-3 py-1 rounded text-sm font-medium ${
                      alert.active
                        ? 'bg-green-500 hover:bg-green-600'
                        : 'bg-gray-500 hover:bg-gray-600'
                    }`}
                  >
                    {alert.active ? 'On' : 'Off'}
                  </button>
                  <button
                    onClick={() => handleTestAlert(alert.id)}
                    className="px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded text-sm"
                    title="Test alert"
                  >
                    🔔
                  </button>
                  <button
                    onClick={() => handleDeleteAlert(alert.id)}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 rounded text-sm"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="bg-orange-500/20 border border-orange-500 rounded-lg p-4">
        <h3 className="font-semibold mb-2">💡 Alert Examples</h3>
        <ul className="text-sm text-gray-300 space-y-1">
          <li>• Steel price drops below $X per ton</li>
          <li>• Daily supplier price comparison at 9 AM</li>
          <li>• Inventory falls below minimum threshold</li>
          <li>• Weekly fabrication schedule reminders</li>
          <li>• Market API updates for material costs</li>
        </ul>
      </div>
    </div>
  )
}
