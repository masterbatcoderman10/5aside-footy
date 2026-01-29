export interface Venue {
  id: string
  name: string
  location: string | null
  isActive: boolean
  deactivatedAt: string | null
}
