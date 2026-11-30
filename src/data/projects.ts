export type ProjectWriteup = {
  problem: string
  approach: readonly string[]
  results: readonly string[]
  next: string
}

export type Project = {
  slug: string
  title: string
  href: string
  description: string
  tech: readonly string[]
  writeup?: ProjectWriteup
}

export const projects: readonly Project[] = [
  {
    slug: 'transit-ghost-tracker',
    title: 'Transit Ghost Tracker',
    href: 'https://github.com/Phillipmoore01/transit-ghost-tracker',
    description:
      'Measures how reliably a transit agency runs its published schedule: scheduled trips that never ran and how far arrivals drift from the timetable, per route and per stop.',
    tech: ['C#', '.NET', 'PostgreSQL', 'GTFS / GTFS-Realtime', 'Docker'],
    writeup: {
      problem:
        'A published timetable does not show which scheduled trips actually ran. Agencies publish live vehicle positions, but a trip that never ran leaves no record, and a gap in the feed looks the same as a missing bus.',
      approach: [
        "Imports the agency's GTFS schedule every 6 hours and keeps earlier versions, so each service day is judged against the schedule that was in effect.",
        'Polls GTFS-Realtime vehicle positions every 20 seconds and stores them with idempotent batch inserts.',
        'Infers when each trip reached each stop, interpolating along scheduled times when polling missed a stop.',
        'Classifies every scheduled trip as observed, not observed, feed gap, or route not tracked, so feed outages are not counted as trips that did not run.',
      ],
      results: [
        'Report pages per route and stop: share of trips that did not run, share of on-time arrivals, and median delay.',
        'Runs as a Docker Compose stack (PostgreSQL, migrations, ingestion worker, web app); CI builds the images, starts the stack, and checks the health endpoint.',
        'Integration tests run against real PostgreSQL containers with Testcontainers.',
      ],
      next: 'Deploy to a continuously running host and compare results with published agency performance data.',
    },
  },
  {
    slug: 'rrc-production-lookup',
    title: 'RRC Production Lookup',
    href: 'https://github.com/Phillipmoore01/rrc-production-lookup',
    description:
      'Converts Texas Railroad Commission oil and gas ledgers from EBCDIC mainframe files into a relational database, with about 73 million monthly production records loaded.',
    tech: ['C#', '.NET', 'SQL Server', 'EF Core'],
    writeup: {
      problem:
        'Royalty owners check their payments against the production reported for their lease or well. The Railroad Commission of Texas publishes this data free of charge, but as EBCDIC mainframe files with fixed record layouts, which most owners cannot use.',
      approach: [
        'A dependency-free decoding library for EBCDIC text (code page 037) and packed and zoned decimal fields.',
        "A parser for the ledger's 160-byte records, following the layouts in the published user's guide. Malformed or orphaned records are quarantined with their raw bytes instead of being dropped.",
        'An ingestion host that loads leases and monthly production into SQL Server through EF Core; reloading a lease updates existing months and adds new ones.',
        'Golden-file tests built from real records, with expected values decoded independently of the parser.',
      ],
      results: [
        'The full statewide oil and gas ledgers parse with no rejected records.',
        '159,737 oil leases and 220,152 gas wells loaded: about 73.4 million lease and well months, January 1993 through October 2024.',
      ],
      next: 'A lookup UI by lease, well, operator, and county; scheduled monthly loads on Azure; and a check of royalty statements against reported production.',
    },
  },
  {
    slug: 'restful-web-service',
    title: 'RESTful Web Service',
    href: 'https://github.com/Phillipmoore01/RestfulWebService',
    description:
      'REST service deployed on AWS, backed by a MySQL database with 5M+ records and tools for viewing, editing, and validating data.',
    tech: ['PHP', 'MySQL', 'NGINX', 'AWS'],
  },
  {
    slug: 'save-the-princess',
    title: 'Save The Princess',
    href: 'https://github.com/Phillipmoore01/SaveThePrincess',
    description:
      'Turn-based RPG with procedural level generation and NPC behavior driven by finite state machines.',
    tech: ['C#', 'Unity'],
  },
]
