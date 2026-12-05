import Navbar from '@/components/site/Navbar'
import Hero from '@/components/home/Hero'
import Footer from '@/components/site/Footer'
import ContentCard from '@/components/content/ContentCard'
import About from '@/components/home/About'
import { getTopItems } from '@/content'
import Link from 'next/link'
import { staticPageMetadata } from '@/lib/seo'

export const metadata = staticPageMetadata('/')

export default function Home() {
  const topBlogPosts = getTopItems('blog', 3)
  const topProjects = getTopItems('project', 3)
  const topStories = getTopItems('story', 3)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-5xl space-y-20 px-6 py-16 sm:px-8">
        <Hero />

        {/* Projects Section */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-semibold text-foreground">Projects</h2>
            <Link href="/projects" className="text-muted-foreground hover:text-primary transition-colors">
              View all →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topProjects.map((project) => (
              <ContentCard key={project.slug} item={project} showLink={true} />
            ))}
          </div>
        </section>

        {/* Stories Section */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-semibold text-foreground">Stories</h2>
            <Link href="/stories" className="text-muted-foreground hover:text-primary transition-colors">
              View all →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topStories.map((story) => (
              <ContentCard key={story.slug} item={story} showLink={true} />
            ))}
          </div>
        </section>

        {/* Blog Posts Section */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-semibold text-foreground">Blogs</h2>
            <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">
              View all →
            </Link>
          </div>
          <div className="space-y-6">
            {topBlogPosts.map((post) => (
              <ContentCard key={post.slug} item={post} showLink={true} />
            ))}
          </div>
        </section>

        <About />
      </main>
      <Footer />
    </div>
  )
}
