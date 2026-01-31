import { v4 as uuidv4 } from 'uuid'

interface Device {
  id: string
  name: string
  type: 'camera' | 'sensor' | 'notifier'
  status: 'online' | 'offline'
  lastActivity?: string
  icon: string
  config?: any
}

interface Snapshot {
  id: string
  deviceId: string
  timestamp: string
  url?: string
}

// In-memory storage for demo
let deviceStore: Device[] = []
let snapshotStore: Snapshot[] = []

export class DeviceService {
  async add(data: any): Promise<Device> {
    const device: Device = {
      id: uuidv4(),
      name: data.name,
      type: data.type,
      status: 'online',
      lastActivity: new Date().toISOString(),
      icon: this.getDefaultIcon(data.type),
      config: data.config ? JSON.parse(data.config) : {},
    }

    deviceStore.push(device)
    return device
  }

  async list(): Promise<Device[]> {
    return deviceStore
  }

  async remove(id: string): Promise<void> {
    deviceStore = deviceStore.filter(d => d.id !== id)
  }

  async captureSnapshot(deviceId: string): Promise<Snapshot> {
    const device = deviceStore.find(d => d.id === deviceId)
    if (!device) throw new Error('Device not found')
    if (device.type !== 'camera') throw new Error('Device is not a camera')

    const snapshot: Snapshot = {
      id: uuidv4(),
      deviceId,
      timestamp: new Date().toISOString(),
      url: this.generateDemoSnapshot(),
    }

    snapshotStore.push(snapshot)

    // Update device last activity
    const index = deviceStore.findIndex(d => d.id === deviceId)
    if (index !== -1) {
      deviceStore[index].lastActivity = new Date().toISOString()
    }

    return snapshot
  }

  async getSnapshots(): Promise<Snapshot[]> {
    return snapshotStore.slice().reverse()
  }

  async sendNotification(deviceId: string, message: string): Promise<void> {
    const device = deviceStore.find(d => d.id === deviceId)
    if (!device) throw new Error('Device not found')
    if (device.type !== 'notifier') throw new Error('Device is not a notifier')

    // In production, this would use Twilio or other notification service
    console.log(`Sending notification via ${device.name}: ${message}`)

    // Update device last activity
    const index = deviceStore.findIndex(d => d.id === deviceId)
    if (index !== -1) {
      deviceStore[index].lastActivity = new Date().toISOString()
    }
  }

  private getDefaultIcon(type: string): string {
    switch (type) {
      case 'camera': return '📷'
      case 'sensor': return '📡'
      case 'notifier': return '📢'
      default: return '🔌'
    }
  }

  private generateDemoSnapshot(): string {
    // Generate a demo SVG snapshot
    const timestamp = new Date().toLocaleString()
    const svg = `
      <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="300" fill="#2d3748"/>
        <text x="200" y="140" font-family="Arial" font-size="16" fill="#a0aec0" text-anchor="middle">
          Fab Shop Camera
        </text>
        <text x="200" y="165" font-family="Arial" font-size="12" fill="#718096" text-anchor="middle">
          ${timestamp}
        </text>
      </svg>
    `
    return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
  }
}
