"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { ChevronRight, Calendar, User } from "lucide-react"

export default function BlogClientPage() {
  const blogPosts = [
    {
      id: 1,
      title: "Ultimate Guide to Bali Beaches",
      excerpt:
        "Discover the most beautiful beaches in Bali, from popular spots like Seminyak to hidden gems like Nyang Nyang.",
      author: "Travel Team",
      date: "Jan 15, 2024",
      category: "Destination Guide",
      image: "/bali-white-sand-beach-tropical-paradise.jpg",
      slug: "ultimate-guide-bali-beaches",
    },
    {
      id: 2,
      title: "Best Time to Visit Bali",
      excerpt:
        "Learn about the best seasons to visit Bali, weather patterns, and how to plan your trip for the perfect experience.",
      author: "Sarah Johnson",
      date: "Jan 12, 2024",
      category: "Travel Tips",
      image: "/bali-tropical-beach-sunset-landscape.jpg",
      slug: "best-time-visit-bali",
    },
    {
      id: 3,
      title: "Hidden Gems in Ubud",
      excerpt:
        "Explore the lesser-known temples, waterfalls, and cultural sites in Ubud that will make your visit unforgettable.",
      author: "Local Expert",
      date: "Jan 10, 2024",
      category: "Hidden Gems",
      image: "/ubud-rice-terraces-sunset-bali.jpg",
      slug: "hidden-gems-ubud",
    },
    {
      id: 4,
      title: "Bali Food Adventure",
      excerpt: "Sample authentic Balinese cuisine and learn about the flavors that make Bali a culinary destination.",
      author: "Food Lover",
      date: "Jan 8, 2024",
      category: "Cuisine",
      image: "/bali-destination-2.jpg",
      slug: "bali-food-adventure",
    },
    {
      id: 5,
      title: "Cultural Experiences in Bali",
      excerpt: "Immerse yourself in Balinese culture through temples, ceremonies, and traditional arts and crafts.",
      author: "Cultural Guide",
      date: "Jan 5, 2024",
      category: "Culture",
      image: "/bali-honeymoon-romantic-sunset-couple.jpg",
      slug: "cultural-experiences-bali",
    },
    {
      id: 6,
      title: "Bali Budget Travel Tips",
      excerpt:
        "Travel to Bali on a budget without compromising on experiences. Learn money-saving tips and budget-friendly activities.",
      author: "Budget Traveler",
      date: "Jan 1, 2024",
      category: "Budget",
      image: "/ubud-rice-terraces-sunset-bali.jpg",
      slug: "bali-budget-travel-tips",
    },
  ]

  return (
    <main className="min-h-screen bg-neutral-50">
      <Navbar />
      <WhatsAppButton />

      {/* Page Header */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-accent/5 to-neutral-50">
        <div className="max-w-7xl mx-auto space-y-4">
          <h1 className="font-serif text-5xl font-bold text-neutral-900">Travel Blog</h1>
          <p className="text-lg text-neutral-600">Insider tips, guides, and inspiration for your Bali adventure</p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-lg overflow-hidden shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-72 lg:h-full overflow-hidden">
                <img
                  src={blogPosts[0].image || "/placeholder.svg"}
                  alt={blogPosts[0].title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center space-y-6">
                <div>
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase rounded">
                    Featured
                  </span>
                </div>
                <h2 className="font-serif text-4xl font-bold text-neutral-900">{blogPosts[0].title}</h2>
                <p className="text-neutral-600 text-lg leading-relaxed">{blogPosts[0].excerpt}</p>
                <div className="flex gap-6 text-sm text-neutral-600">
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    <span>{blogPosts[0].author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{blogPosts[0].date}</span>
                  </div>
                </div>
                <a
                  href={`/blog/${blogPosts[0].slug}`}
                  className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all w-fit"
                >
                  Read Article
                  <ChevronRight size={20} className="ml-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Posts Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-neutral-900 mb-12">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow duration-300"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-4 flex flex-col h-full">
                  <div>
                    <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs font-bold uppercase rounded mb-3">
                      {post.category}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2 line-clamp-2">{post.title}</h3>
                  </div>

                  <p className="text-neutral-600 text-sm leading-relaxed flex-grow line-clamp-3">{post.excerpt}</p>

                  <div className="flex gap-4 text-xs text-neutral-500 border-t border-neutral-200 pt-4">
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </div>
                  </div>

                  <a
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-primary font-semibold text-sm hover:text-primary-light transition-colors"
                  >
                    Read More
                    <ChevronRight size={16} className="ml-1" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h2 className="font-serif text-4xl font-bold text-neutral-900">Get Travel Tips Weekly</h2>
          <p className="text-neutral-600">
            Subscribe to our newsletter for exclusive tips, deals, and travel inspiration.
          </p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded border border-neutral-300 focus:outline-none focus:border-primary"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-neutral-50 rounded hover:bg-primary-light transition-colors font-medium"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  )
}
