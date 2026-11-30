import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import App from './App.tsx'
import { ThemeProvider } from './theme/ThemeProvider.tsx'
import { projects } from './data/projects.ts'

function renderApp() {
  render(
    <ThemeProvider>
      <App />
    </ThemeProvider>,
  )
}

describe('App', () => {
  it('renders the main heading', () => {
    renderApp()
    expect(screen.getByRole('heading', { level: 1, name: /phillip moore/i })).toBeInTheDocument()
  })

  it('renders each section the navigation links to', () => {
    renderApp()
    const nav = screen.getByRole('navigation', { name: /primary/i })
    for (const link of within(nav).getAllByRole('link')) {
      const id = link.getAttribute('href')?.replace(/^#/, '')
      expect(id).toBeTruthy()
      expect(document.getElementById(id!)).not.toBeNull()
    }
  })

  it('links every project to its GitHub repository', () => {
    renderApp()
    for (const project of projects) {
      const link = screen.getByRole('link', { name: project.title })
      expect(link).toHaveAttribute('href', project.href)
      expect(project.href).toMatch(/^https:\/\/github\.com\/Phillipmoore01\//)
    }
  })

  it('renders the work experience entry', () => {
    renderApp()
    expect(screen.getByRole('heading', { level: 3, name: /reynolds and reynolds/i })).toBeInTheDocument()
  })
})
