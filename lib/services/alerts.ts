import { v4 as uuidv4 } from 'uuid'

interface Alert {
  id: string
  name: string
  condition: string
  threshold?: string
  schedule?: string
  active: boolean
  lastTriggered?: string
  createdAt: string
}

// In-memory storage for demo
let alertStore: Alert[] = []

export class AlertService {
  async create(data: Partial<Alert>): Promise<Alert> {
    const alert: Alert = {
      id: uuidv4(),
      name: data.name || 'Unnamed Alert',
      condition: data.condition || 'custom',
      threshold: data.threshold,
      schedule: data.schedule,
      active: true,
      createdAt: new Date().toISOString(),
    }

    alertStore.push(alert)
    return alert
  }

  async list(): Promise<Alert[]> {
    return alertStore.slice().reverse()
  }

  async update(id: string, data: Partial<Alert>): Promise<Alert> {
    const index = alertStore.findIndex(a => a.id === id)
    if (index === -1) throw new Error('Alert not found')

    alertStore[index] = { ...alertStore[index], ...data }
    return alertStore[index]
  }

  async delete(id: string): Promise<void> {
    alertStore = alertStore.filter(a => a.id !== id)
  }

  async test(id: string): Promise<void> {
    const alert = alertStore.find(a => a.id === id)
    if (!alert) throw new Error('Alert not found')

    // Simulate sending notification
    console.log(`Test notification sent for alert: ${alert.name}`)

    // Update last triggered
    const index = alertStore.findIndex(a => a.id === id)
    if (index !== -1) {
      alertStore[index].lastTriggered = new Date().toISOString()
    }
  }

  async checkAlerts(): Promise<void> {
    // This would be called by cron jobs
    for (const alert of alertStore.filter(a => a.active)) {
      // Check conditions and trigger if needed
      console.log(`Checking alert: ${alert.name}`)
    }
  }
}
