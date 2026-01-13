import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { Check } from "lucide-react"

export const metadata = {
  title: "About Us - Bali Tours | Premium Travel Experiences",
  description:
    "Learn about our mission to provide unforgettable Bali travel experiences with professional guides and personalized service.",
}

export default function AboutPage() {
  const values = [
    {
      title: "Authentic Experiences",
      description: "We share genuine Balinese culture and traditions with respect and expertise.",
    },
    {
      title: "Safety First",
      description: "Your safety and comfort are our top priorities on every tour.",
    },
    {
      title: "Professional Guides",
      description: "Our experienced local guides provide insider knowledge and warm hospitality.",
    },
    {
      title: "Sustainable Tourism",
      description: "We support local communities and practice responsible tourism.",
    },
  ]

  return (
    <main className="min-h-screen bg-neutral-50">
      <Navbar />
      <WhatsAppButton />

      {/* Page Header */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-accent/5 to-neutral-50">
        <div className="max-w-7xl mx-auto space-y-4">
          <h1 className="font-serif text-5xl font-bold text-neutral-900">About Bali Tours</h1>
          <p className="text-lg text-neutral-600">Your trusted partner for unforgettable Bali adventures</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-serif text-4xl font-bold text-neutral-900">Our Story</h2>
            <p className="text-neutral-600 leading-relaxed">
              Founded in 2015, Bali Tours began with a simple mission: to share the magic of Bali with travelers from
              around the world. What started as a small team of passionate locals has grown into one of the most trusted
              tour operators in Bali.
            </p>
            <p className="text-neutral-600 leading-relaxed">
              We believe that travel is more than just visiting places—it's about connecting with people, cultures, and
              natural beauty. Every tour we create is designed to create meaningful memories that last a lifetime.
            </p>
            <p className="text-neutral-600 leading-relaxed">
              Today, we're proud to have served over 5,000 happy travelers and counting. Our success is built on trust,
              professionalism, and a genuine love for Bali.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-xl">
            <img src="/bali-tropical-beach-sunset-landscape.jpg" alt="Bali Tours team" className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-lg shadow">
            <h3 className="font-serif text-3xl font-bold text-neutral-900 mb-4">Our Vision</h3>
            <p className="text-neutral-600 leading-relaxed">
              To be the most trusted and loved travel partner for anyone seeking authentic, meaningful experiences in
              Bali while supporting sustainable tourism and local communities.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow">
            <h3 className="font-serif text-3xl font-bold text-neutral-900 mb-4">Our Mission</h3>
            <p className="text-neutral-600 leading-relaxed">
              To create personalized, immersive travel experiences that showcase the true beauty, culture, and heart of
              Bali, guided by professional, passionate locals who genuinely care about your journey.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-neutral-900 mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, idx) => (
              <div key={idx} className="flex gap-4">
                <Check size={24} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-2">{value.title}</h3>
                  <p className="text-neutral-600">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary text-neutral-50">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="font-serif text-4xl font-bold mb-2">5000+</p>
            <p className="text-neutral-100">Happy Travelers</p>
          </div>
          <div>
            <p className="font-serif text-4xl font-bold mb-2">9+</p>
            <p className="text-neutral-100">Years Experience</p>
          </div>
          <div>
            <p className="font-serif text-4xl font-bold mb-2">50+</p>
            <p className="text-neutral-100">Tour Packages</p>
          </div>
          <div>
            <p className="font-serif text-4xl font-bold mb-2">15+</p>
            <p className="text-neutral-100">Expert Guides</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h2 className="font-serif text-4xl font-bold text-neutral-900">Ready to Join Us?</h2>
          <p className="text-neutral-600">
            Start your Bali adventure with the most trusted tour operator on the island.
          </p>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-primary text-neutral-50 rounded hover:bg-primary-light transition-colors font-medium"
          >
            Get Started Today
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
