export type Project = {
  title: string
  href: string
  description: string
  tech: readonly string[]
}

export const projects: readonly Project[] = [
  {
    title: 'Transit Ghost Tracker',
    href: 'https://github.com/Phillipmoore01/transit-ghost-tracker',
    description:
      'Measures how reliably a transit agency runs its published schedule: scheduled trips that never ran and how far arrivals drift from the timetable, per route and per stop.',
    tech: ['C#', '.NET', 'GTFS / GTFS-Realtime', 'Docker'],
  },
  {
    title: 'RRC Production Lookup',
    href: 'https://github.com/Phillipmoore01/rrc-production-lookup',
    description:
      'Converts Texas Railroad Commission oil and gas ledgers from EBCDIC mainframe files into a relational database, with about 73 million monthly production records loaded.',
    tech: ['C#', '.NET', 'SQL Server'],
  },
  {
    title: 'RESTful Web Service',
    href: 'https://github.com/Phillipmoore01/RestfulWebService',
    description:
      'REST service deployed on AWS, backed by a MySQL database with 5M+ records and tools for viewing, editing, and validating data.',
    tech: ['PHP', 'MySQL', 'NGINX', 'AWS'],
  },
  {
    title: 'Save The Princess',
    href: 'https://github.com/Phillipmoore01/SaveThePrincess',
    description:
      'Turn-based RPG with procedural level generation and NPC behavior driven by finite state machines.',
    tech: ['C#', 'Unity'],
  },
]
