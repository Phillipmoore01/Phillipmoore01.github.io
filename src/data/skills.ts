export type SkillGroup = {
  label: string
  items: readonly string[]
}

export const skillGroups: readonly SkillGroup[] = [
  {
    label: 'Languages',
    items: ['C#', 'T-SQL', 'JavaScript', 'TypeScript', 'HTML/CSS', 'PHP', 'Python', 'Java', 'C'],
  },
  {
    label: 'Frameworks',
    items: ['.NET', '.NET MAUI', 'Xamarin', 'ASP.NET Core MVC', 'WCF', 'jQuery', 'React', 'Unity'],
  },
  {
    label: 'Databases',
    items: ['SQL Server', 'MySQL', 'PostgreSQL', 'SQLite', 'MongoDB'],
  },
  {
    label: 'Tools & platforms',
    items: ['Visual Studio', 'Git', 'GitHub Actions', 'Docker', 'IIS', 'AWS', 'NGINX', 'Linux'],
  },
]
