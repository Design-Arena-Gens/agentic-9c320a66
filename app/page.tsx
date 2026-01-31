'use client'

import { useState, useEffect } from 'react'
import BrowserControl from './components/BrowserControl'
import Memory from './components/Memory'
import Alerts from './components/Alerts'
import Skills from './components/Skills'
import DeviceNodes from './components/DeviceNodes'
import ChatInterface from './components/ChatInterface'

export default function Home() {
  const [activeTab, setActiveTab] = useState('chat')
  const [notifications, setNotifications] = useState<any[]>([])

  useEffect(() => {
    // Subscribe to notifications
    const eventSource = new EventSource('/api/notifications/stream')

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data)
      setNotifications(prev => [data, ...prev].slice(0, 10))
    }

    return () => eventSource.close()
  }, [])

  const tabs = [
    { id: 'chat', name: 'Chat', icon: '💬' },
    { id: 'browser', name: 'Browser', icon: '🌐' },
    { id: 'memory', name: 'Memory', icon: '🧠' },
    { id: 'alerts', name: 'Alerts', icon: '🔔' },
    { id: 'skills', name: 'Skills', icon: '⚡' },
    { id: 'devices', name: 'Devices', icon: '📱' },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-6">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Helybot
          </h1>
          <p className="text-gray-300">Intelligent Agent System for Fabrication & Operations</p>
        </header>

        {/* Notification Bar */}
        {notifications.length > 0 && (
          <div className="mb-4 bg-blue-500/20 border border-blue-500 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">🔔</span>
              <span className="flex-1">{notifications[0].message}</span>
              <span className="text-xs text-gray-400">{new Date(notifications[0].timestamp).toLocaleTimeString()}</span>
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 shadow-2xl">
          {activeTab === 'chat' && <ChatInterface />}
          {activeTab === 'browser' && <BrowserControl />}
          {activeTab === 'memory' && <Memory />}
          {activeTab === 'alerts' && <Alerts />}
          {activeTab === 'skills' && <Skills />}
          {activeTab === 'devices' && <DeviceNodes />}
        </div>
      </div>
    </main>
  )
}
