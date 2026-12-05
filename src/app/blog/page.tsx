import Navbar from '@/components/site/Navbar'
import Footer from '@/components/site/Footer'
import ContentCard from '@/components/content/ContentCard'
import { getContentByType } from '@/content'
import { staticPageMetadata } from '@/lib/seo'

export const metadata = staticPageMetadata('/blog/')

export default function Blog() {
  const blogPosts = getContentByType('blog')

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-16 sm:px-8">
        <div className="space-y-8">
          <header className="space-y-4">
            <h1 className="text-4xl font-bold mb-8">Blog</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Weird thinkings.
            </p>
          </header>

          <div className="space-y-6">
            {blogPosts.map((post) => (
              <ContentCard key={post.slug} item={post} showLink={true} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
