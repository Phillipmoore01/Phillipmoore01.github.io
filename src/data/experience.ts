export type WorkSystem = {
  name: string
  platform: string
  detail: string
}

export type Job = {
  title: string
  company: string
  location: string
  dates: string
  summary: string
  systems: readonly WorkSystem[]
}

export const jobs: readonly Job[] = [
  {
    title: 'Software Developer',
    company: 'The Reynolds and Reynolds Company',
    location: 'Houston, TX',
    dates: 'Oct 2024 – Present',
    summary:
      'Build and maintain C#/.NET mobile and web applications for automotive dealership and parts-department software.',
    systems: [
      {
        name: 'Parts-inventory mobile app',
        platform: 'Android, .NET MAUI',
        detail: '2,000–3,000 users',
      },
      {
        name: 'Accessory catalog, quoting & point-of-sale platform',
        platform: 'ASP.NET, SQL Server',
        detail: '2,000–3,000 users, maintained through end of life',
      },
      {
        name: 'Delivery-logistics platform',
        platform: 'Web',
        detail: 'In-app help pages',
      },
    ],
  },
]
