'use client'

import { useState, useEffect } from 'react'

interface Skill {
  id: string
  name: string
  description: string
  category: string
  installed: boolean
  enabled: boolean
  icon: string
}

export default function Skills() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [filter, setFilter] = useState<string>('all')

  useEffect(() => {
    loadSkills()
  }, [])

  const loadSkills = async () => {
    try {
      const response = await fetch('/api/skills')
      const data = await response.json()
      setSkills(data.skills || [])
    } catch (error) {
      console.error('Failed to load skills:', error)
    }
  }

  const handleInstallSkill = async (id: string) => {
    try {
      await fetch(`/api/skills/${id}/install`, { method: 'POST' })
      loadSkills()
    } catch (error) {
      console.error('Failed to install skill:', error)
    }
  }

  const handleToggleSkill = async (id: string, enabled: boolean) => {
    try {
      await fetch(`/api/skills/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled }),
      })
      loadSkills()
    } catch (error) {
      console.error('Failed to toggle skill:', error)
    }
  }

  const handleUninstallSkill = async (id: string) => {
    if (!confirm('Are you sure you want to uninstall this skill?')) return
    try {
      await fetch(`/api/skills/${id}`, { method: 'DELETE' })
      loadSkills()
    } catch (error) {
      console.error('Failed to uninstall skill:', error)
    }
  }

  const categories = ['all', ...new Set(skills.map(s => s.category))]
  const filteredSkills = filter === 'all' ? skills : skills.filter(s => s.category === filter)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Skills Marketplace</h2>
        <p className="text-gray-300 mb-6">
          Install and manage skills to extend Helybot's capabilities.
        </p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
              filter === cat
                ? 'bg-blue-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSkills.map(skill => (
          <div
            key={skill.id}
            className={`bg-gray-700 rounded-lg p-4 border-2 ${
              skill.installed && skill.enabled
                ? 'border-green-500'
                : skill.installed
                ? 'border-gray-600'
                : 'border-transparent'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="text-3xl">{skill.icon}</div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1">{skill.name}</h3>
                <p className="text-sm text-gray-300 mb-2">{skill.description}</p>
                <div className="flex gap-2 items-center">
                  <span className="text-xs bg-blue-500/30 px-2 py-1 rounded capitalize">
                    {skill.category}
                  </span>
                  {skill.installed && (
                    <span className={`text-xs px-2 py-1 rounded ${
                      skill.enabled ? 'bg-green-500/30' : 'bg-gray-500/30'
                    }`}>
                      {skill.enabled ? 'Enabled' : 'Disabled'}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              {!skill.installed ? (
                <button
                  onClick={() => handleInstallSkill(skill.id)}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded font-medium"
                >
                  Install
                </button>
              ) : (
                <>
                  <button
                    onClick={() => handleToggleSkill(skill.id, !skill.enabled)}
                    className={`flex-1 py-2 rounded font-medium ${
                      skill.enabled
                        ? 'bg-yellow-500 hover:bg-yellow-600'
                        : 'bg-green-500 hover:bg-green-600'
                    }`}
                  >
                    {skill.enabled ? 'Disable' : 'Enable'}
                  </button>
                  <button
                    onClick={() => handleUninstallSkill(skill.id)}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded"
                  >
                    🗑️
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredSkills.length === 0 && (
        <div className="text-center text-gray-400 py-8">
          <p className="text-4xl mb-2">⚡</p>
          <p>No skills found in this category</p>
        </div>
      )}

      <div className="bg-green-500/20 border border-green-500 rounded-lg p-4">
        <h3 className="font-semibold mb-2">💡 Available Skill Categories</h3>
        <ul className="text-sm text-gray-300 space-y-1">
          <li>• <strong>Communication:</strong> Gmail, SMS, Slack integration</li>
          <li>• <strong>Calendar:</strong> Google Calendar, scheduling</li>
          <li>• <strong>Location:</strong> GPS tracking, geofencing</li>
          <li>• <strong>Data:</strong> CSV parsing, Excel integration</li>
          <li>• <strong>APIs:</strong> Weather, market data, custom webhooks</li>
        </ul>
      </div>
    </div>
  )
}
