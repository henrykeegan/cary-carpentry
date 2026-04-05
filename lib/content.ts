import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkHtml from 'remark-html'

const contentDir = path.join(process.cwd(), 'content')

export interface PortfolioProject {
  slug: string
  title: string
  excerpt: string
  description: string
  location: string
  type: string
  year: string
  heroImage: string
  images: string[]
  featured: boolean
  contentHtml?: string
}

export interface Service {
  slug: string
  title: string
  description: string
  longDescription: string
  image: string
  features: string[]
}

export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  const portfolioDir = path.join(contentDir, 'portfolio')
  const filenames = fs.readdirSync(portfolioDir)

  const projects = await Promise.all(
    filenames
      .filter((f) => f.endsWith('.md'))
      .map(async (filename) => {
        const slug = filename.replace(/\.md$/, '')
        const filePath = path.join(portfolioDir, filename)
        const fileContents = fs.readFileSync(filePath, 'utf8')
        const { data, content } = matter(fileContents)

        const processed = await remark().use(remarkHtml).process(content)
        const contentHtml = processed.toString()

        return {
          slug,
          title: data.title,
          excerpt: data.excerpt,
          description: data.description,
          location: data.location,
          type: data.type,
          year: data.year,
          heroImage: data.heroImage,
          images: data.images || [],
          featured: data.featured || false,
          contentHtml,
        } as PortfolioProject
      })
  )

  return projects.sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1))
}

export async function getPortfolioProject(slug: string): Promise<PortfolioProject | null> {
  try {
    const filePath = path.join(contentDir, 'portfolio', `${slug}.md`)
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const { data, content } = matter(fileContents)

    const processed = await remark().use(remarkHtml).process(content)
    const contentHtml = processed.toString()

    return {
      slug,
      title: data.title,
      excerpt: data.excerpt,
      description: data.description,
      location: data.location,
      type: data.type,
      year: data.year,
      heroImage: data.heroImage,
      images: data.images || [],
      featured: data.featured || false,
      contentHtml,
    }
  } catch {
    return null
  }
}

export function getServices(): Service[] {
  const filePath = path.join(contentDir, 'services.json')
  const fileContents = fs.readFileSync(filePath, 'utf8')
  return JSON.parse(fileContents)
}
