import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Bali Tours - Experience the Magic of Bali",
  description: "Discover unforgettable travel packages to Bali. Private tours, local guides, and premium experiences.",
}

export default function Home() {
  const popularTours = [
    {
      id: 1,
      name: "Ubud Adventure",
      duration: "Full Day",
      highlight: "Rice terraces, temples & local culture",
      image: "/ubud-rice-terraces-sunset-bali.jpg",
    },
    {
      id: 2,
      name: "Beach Paradise",
      duration: "Half Day",
      highlight: "White sand beaches & water activities",
      image: "/bali-white-sand-beach-tropical-paradise.jpg",
    },
    {
      id: 3,
      name: "Honeymoon Escape",
      duration: "2 Days",
      highlight: "Romantic sunset dinners & spa",
      image: "/bali-honeymoon-romantic-sunset-couple.jpg",
    },
  ]

  const highlights = [
    { title: "Private Tour", desc: "Customized itineraries" },
    { title: "Local Guides", desc: "Authentic cultural experience" },
    { title: "Best Price", desc: "Competitive rates guaranteed" },
    { title: "Trusted", desc: "5000+ happy travelers" },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      country: "USA",
      rating: 5,
      text: "The best travel experience of my life! Professional guides and amazing itinerary.",
    },
    {
      name: "Michael Chen",
      country: "Singapore",
      rating: 5,
      text: "Exceeded all expectations. Highly recommended for anyone visiting Bali.",
    },
  ]

  return (
    <main className="min-h-screen bg-neutral-50">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-20 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-accent/5 to-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-primary font-medium text-sm uppercase tracking-wide">Welcome to Paradise</p>
                <h1 className="font-serif text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
                  Explore the Beauty of Bali With Us
                </h1>
              </div>

              <p className="text-lg text-neutral-600 leading-relaxed">
                Discover the magic of Bali through carefully curated travel experiences. From pristine beaches to
                cultural treasures, let us guide you to unforgettable moments.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary text-neutral-50 rounded hover:bg-primary-light transition-colors font-medium"
                >
                  Chat on WhatsApp
                </a>
                <Link
                  href="/tours"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary rounded hover:bg-primary/5 transition-colors font-medium"
                >
                  View Packages
                  <ChevronRight size={20} className="ml-2" />
                </Link>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden shadow-xl">
              <img src="/bali-tropical-beach-sunset-landscape.jpg" alt="Beautiful Bali landscape" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {highlights.map((item, idx) => (
              <div key={idx} className="text-center space-y-2">
                <h3 className="font-semibold text-neutral-900">{item.title}</h3>
                <p className="text-sm text-neutral-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Tours Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <p className="text-primary font-medium text-sm uppercase tracking-wide">Popular Experiences</p>
            <h2 className="font-serif text-4xl font-bold text-neutral-900">Our Best Tour Packages</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">Handpicked experiences that showcase the best of Bali</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularTours.map((tour) => (
              <div
                key={tour.id}
                className="rounded-lg overflow-hidden bg-white shadow hover:shadow-xl transition-shadow"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={tour.image || "/placeholder.svg"}
                    alt={tour.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-sm text-primary font-medium mb-2">{tour.duration}</p>
                    <h3 className="font-serif text-2xl font-bold text-neutral-900">{tour.name}</h3>
                  </div>
                  <p className="text-neutral-600">{tour.highlight}</p>
                  <a
                    href="https://wa.me/1234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-primary font-medium hover:gap-2 transition-all"
                  >
                    Book Now
                    <ChevronRight size={18} className="ml-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/tours"
              className="inline-flex items-center px-8 py-3 border-2 border-primary text-primary rounded hover:bg-primary/5 transition-colors font-medium"
            >
              View All Packages
              <ChevronRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <p className="text-primary font-medium text-sm uppercase tracking-wide">Happy Travelers</p>
            <h2 className="font-serif text-4xl font-bold text-neutral-900">What Our Guests Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-accent text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-neutral-700 mb-6 leading-relaxed">{testimonial.text}</p>
                <div className="border-t border-neutral-200 pt-4">
                  <p className="font-semibold text-neutral-900">{testimonial.name}</p>
                  <p className="text-sm text-neutral-600">{testimonial.country}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <p className="text-primary font-medium text-sm uppercase tracking-wide">Visual Stories</p>
            <h2 className="font-serif text-4xl font-bold text-neutral-900">Gallery Highlights</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-lg overflow-hidden h-48 md:h-56">
                <img
                  src={`/bali-destination-${i}.jpg`}
                  alt={`Bali destination ${i}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300 cursor-pointer"
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/gallery"
              className="inline-flex items-center px-8 py-3 border-2 border-primary text-primary rounded hover:bg-primary/5 transition-colors font-medium"
            >
              View Full Gallery
              <ChevronRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-neutral-50">
        <div className="max-w-7xl mx-auto text-center space-y-8">
          <h2 className="font-serif text-4xl font-bold">Ready for Your Bali Adventure?</h2>
          <p className="text-xl text-neutral-100 max-w-2xl mx-auto">
            Start planning your dream vacation today. Chat with us on WhatsApp for personalized recommendations.
          </p>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-accent text-primary rounded hover:bg-accent/90 transition-colors font-medium"
          >
            Chat Now
            <ChevronRight size={20} className="ml-2" />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
