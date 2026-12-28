export type WorkProject = {
  name: string
  label: 'Client project' | 'Demo build' | 'Own product'
  description: string
  url: string
  desktop: string
  mobile?: string
  featured: boolean
  order: number
}
