'use client'

import { useState, useEffect } from 'react'

interface Device {
  id: string
  name: string
  type: 'camera' | 'sensor' | 'notifier'
  status: 'online' | 'offline'
  lastActivity?: string
  icon: string
}

export default function DeviceNodes() {
  const [devices, setDevices] = useState<Device[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    type: 'camera' as Device['type'],
    config: '',
  })
  const [snapshots, setSnapshots] = useState<any[]>([])

  useEffect(() => {
    loadDevices()
    loadSnapshots()
  }, [])

  const loadDevices = async () => {
    try {
      const response = await fetch('/api/devices')
      const data = await response.json()
      setDevices(data.devices || [])
    } catch (error) {
      console.error('Failed to load devices:', error)
    }
  }

  const loadSnapshots = async () => {
    try {
      const response = await fetch('/api/devices/snapshots')
      const data = await response.json()
      setSnapshots(data.snapshots || [])
    } catch (error) {
      console.error('Failed to load snapshots:', error)
    }
  }

  const handleAddDevice = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await fetch('/api/devices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      setShowAddForm(false)
      setFormData({ name: '', type: 'camera', config: '' })
      loadDevices()
    } catch (error) {
      console.error('Failed to add device:', error)
    }
  }

  const handleCaptureSnapshot = async (deviceId: string) => {
    try {
      await fetch(`/api/devices/${deviceId}/capture`, { method: 'POST' })
      loadSnapshots()
      alert('Snapshot captured!')
    } catch (error) {
      console.error('Failed to capture snapshot:', error)
    }
  }

  const handleSendNotification = async (deviceId: string) => {
    const message = prompt('Enter notification message:')
    if (!message) return

    try {
      await fetch(`/api/devices/${deviceId}/notify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      })
      alert('Notification sent!')
    } catch (error) {
      console.error('Failed to send notification:', error)
    }
  }

  const handleDeleteDevice = async (deviceId: string) => {
    if (!confirm('Remove this device?')) return
    try {
      await fetch(`/api/devices/${deviceId}`, { method: 'DELETE' })
      loadDevices()
    } catch (error) {
      console.error('Failed to delete device:', error)
    }
  }

  const getDeviceIcon = (type: Device['type']) => {
    switch (type) {
      case 'camera': return '📷'
      case 'sensor': return '📡'
      case 'notifier': return '📢'
      default: return '🔌'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold mb-2">Device Nodes</h2>
          <p className="text-gray-300">
            Manage cameras, sensors, and notification devices for fab shop monitoring.
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium"
        >
          {showAddForm ? 'Cancel' : '+ Add Device'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddDevice} className="bg-gray-700 rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Device Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Fab Shop Camera 1"
              required
              className="w-full bg-gray-600 text-white rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Device Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as Device['type'] })}
              className="w-full bg-gray-600 text-white rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="camera">Camera (Snapshots)</option>
              <option value="sensor">Sensor (Data Collection)</option>
              <option value="notifier">Notifier (SMS/Push)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Configuration (JSON)</label>
            <textarea
              value={formData.config}
              onChange={(e) => setFormData({ ...formData, config: e.target.value })}
              placeholder='{"url": "http://camera-ip:port", "auth": "token"}'
              rows={3}
              className="w-full bg-gray-600 text-white rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-medium"
          >
            Add Device
          </button>
        </form>
      )}

      <div>
        <h3 className="text-lg font-semibold mb-3">Connected Devices ({devices.length})</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {devices.length === 0 ? (
            <div className="col-span-2 text-center text-gray-400 py-8 bg-gray-700/50 rounded-lg">
              <p className="text-4xl mb-2">📱</p>
              <p>No devices connected yet</p>
            </div>
          ) : (
            devices.map(device => (
              <div key={device.id} className="bg-gray-700 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{device.icon || getDeviceIcon(device.type)}</div>
                    <div>
                      <h4 className="font-semibold">{device.name}</h4>
                      <p className="text-xs text-gray-400 capitalize">{device.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${
                      device.status === 'online' ? 'bg-green-500' : 'bg-red-500'
                    }`} />
                    <span className="text-xs capitalize">{device.status}</span>
                  </div>
                </div>

                {device.lastActivity && (
                  <p className="text-xs text-gray-400 mb-3">
                    Last activity: {new Date(device.lastActivity).toLocaleString()}
                  </p>
                )}

                <div className="flex gap-2">
                  {device.type === 'camera' && (
                    <button
                      onClick={() => handleCaptureSnapshot(device.id)}
                      className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded text-sm"
                    >
                      📸 Capture
                    </button>
                  )}
                  {device.type === 'notifier' && (
                    <button
                      onClick={() => handleSendNotification(device.id)}
                      className="flex-1 bg-purple-500 hover:bg-purple-600 text-white py-2 rounded text-sm"
                    >
                      📢 Notify
                    </button>
                  )}
                  <button
                    onClick={() => handleDeleteDevice(device.id)}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded text-sm"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {snapshots.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Recent Snapshots</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {snapshots.slice(0, 6).map(snapshot => (
              <div key={snapshot.id} className="bg-gray-700 rounded-lg overflow-hidden">
                <div className="aspect-video bg-gray-600 flex items-center justify-center">
                  {snapshot.url ? (
                    <img src={snapshot.url} alt="Snapshot" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-4xl">📷</span>
                  )}
                </div>
                <div className="p-2">
                  <p className="text-xs text-gray-400">
                    {new Date(snapshot.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-cyan-500/20 border border-cyan-500 rounded-lg p-4">
        <h3 className="font-semibold mb-2">💡 Device Integration Examples</h3>
        <ul className="text-sm text-gray-300 space-y-1">
          <li>• <strong>Cameras:</strong> Monitor fabrication areas in real-time</li>
          <li>• <strong>Sensors:</strong> Track temperature, humidity, equipment status</li>
          <li>• <strong>Notifiers:</strong> Send SMS alerts via Twilio for urgent issues</li>
          <li>• <strong>Automation:</strong> Trigger actions based on sensor readings</li>
        </ul>
      </div>
    </div>
  )
}
