import { v4 as uuidv4 } from 'uuid'

interface Skill {
  id: string
  name: string
  description: string
  category: string
  installed: boolean
  enabled: boolean
  icon: string
}

// Pre-defined skills marketplace
const availableSkills: Skill[] = [
  {
    id: 'gmail',
    name: 'Gmail Integration',
    description: 'Send and receive emails, manage inbox',
    category: 'communication',
    installed: false,
    enabled: false,
    icon: '📧',
  },
  {
    id: 'calendar',
    name: 'Google Calendar',
    description: 'Schedule events, check availability',
    category: 'calendar',
    installed: false,
    enabled: false,
    icon: '📅',
  },
  {
    id: 'location',
    name: 'Location Services',
    description: 'GPS tracking, geofencing, directions',
    category: 'location',
    installed: false,
    enabled: false,
    icon: '📍',
  },
  {
    id: 'sms',
    name: 'SMS Notifications',
    description: 'Send SMS via Twilio',
    category: 'communication',
    installed: false,
    enabled: false,
    icon: '💬',
  },
  {
    id: 'slack',
    name: 'Slack Integration',
    description: 'Post messages, manage channels',
    category: 'communication',
    installed: false,
    enabled: false,
    icon: '💼',
  },
  {
    id: 'weather',
    name: 'Weather API',
    description: 'Current weather and forecasts',
    category: 'api',
    installed: false,
    enabled: false,
    icon: '🌤️',
  },
  {
    id: 'market',
    name: 'Market Data',
    description: 'Steel prices, commodities tracking',
    category: 'api',
    installed: false,
    enabled: false,
    icon: '📈',
  },
  {
    id: 'csv',
    name: 'CSV Parser',
    description: 'Import/export CSV data',
    category: 'data',
    installed: false,
    enabled: false,
    icon: '📊',
  },
  {
    id: 'excel',
    name: 'Excel Integration',
    description: 'Read and write Excel files',
    category: 'data',
    installed: false,
    enabled: false,
    icon: '📑',
  },
  {
    id: 'webhook',
    name: 'Custom Webhooks',
    description: 'Receive and send webhook events',
    category: 'api',
    installed: false,
    enabled: false,
    icon: '🔗',
  },
]

let skillStore = [...availableSkills]

export class SkillService {
  async list(): Promise<Skill[]> {
    return skillStore
  }

  async install(id: string): Promise<Skill> {
    const index = skillStore.findIndex(s => s.id === id)
    if (index === -1) throw new Error('Skill not found')

    skillStore[index].installed = true
    skillStore[index].enabled = true

    return skillStore[index]
  }

  async uninstall(id: string): Promise<void> {
    const index = skillStore.findIndex(s => s.id === id)
    if (index === -1) throw new Error('Skill not found')

    skillStore[index].installed = false
    skillStore[index].enabled = false
  }

  async update(id: string, data: Partial<Skill>): Promise<Skill> {
    const index = skillStore.findIndex(s => s.id === id)
    if (index === -1) throw new Error('Skill not found')

    skillStore[index] = { ...skillStore[index], ...data }
    return skillStore[index]
  }
}
