import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkHtml from 'remark-html'

const contentDir = path.join(process.cwd(), 'content')

export interface PortfolioImage {
  src: string
  layout: 'full' | 'half' | 'third'
  caption?: string
}

export interface PortfolioProject {
  slug: string
  title: string
  excerpt: string
  description: string
  location?: string
  type: string
  year?: string
  heroImage: string
  images: PortfolioImage[]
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

// Projects marked `draft: true` are left off the site entirely.
export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  const portfolioDir = path.join(contentDir, 'portfolio')

  const projects = await Promise.all(
    fs
      .readdirSync(portfolioDir)
      .filter((f) => f.endsWith('.md'))
      .map(async (filename) => {
        const { data, content } = matter(
          fs.readFileSync(path.join(portfolioDir, filename), 'utf8')
        )
        const processed = await remark().use(remarkHtml).process(content)

        const project: PortfolioProject = {
          slug: filename.replace(/\.md$/, ''),
          title: data.title,
          excerpt: data.excerpt,
          description: data.description,
          location: data.location,
          type: data.type,
          year: data.year,
          heroImage: data.heroImage,
          images: (data.images || []).map((image: string | PortfolioImage) =>
            typeof image === 'string' ? { src: image, layout: 'half' } : image
          ),
          featured: data.featured || false,
          contentHtml: processed.toString(),
        }

        return { project, draft: data.draft === true, order: data.order ?? Infinity }
      })
  )

  return projects
    .filter((p) => !p.draft)
    .sort((a, b) => (a.order === b.order ? 0 : a.order - b.order))
    .map((p) => p.project)
}

export async function getPortfolioProject(slug: string): Promise<PortfolioProject | null> {
  const projects = await getPortfolioProjects()
  return projects.find((p) => p.slug === slug) ?? null
}

export function getServices(): Service[] {
  const filePath = path.join(contentDir, 'services.json')
  const fileContents = fs.readFileSync(filePath, 'utf8')
  return JSON.parse(fileContents)
}
