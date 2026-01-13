"use client"

import { useState } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { ChevronRight } from "lucide-react"

export default function ToursPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = ["all", "half-day", "full-day", "honeymoon", "adventure", "custom"]

  const tours = [
    {
      id: 1,
      name: "Ubud Cultural Tour",
      category: "full-day",
      duration: "8 hours",
      price: "$85",
      highlight: "Rice terraces, temples, traditional crafts",
      description:
        "Experience authentic Bali culture with visits to Tegallalang Rice Terraces, sacred temples, and local artisan workshops.",
      image: "/ubud-rice-terraces-sunset-bali.jpg",
    },
    {
      id: 2,
      name: "Beach Sunrise Experience",
      category: "half-day",
      duration: "4 hours",
      price: "$45",
      highlight: "Spectacular sunrise, swimming, breakfast",
      description:
        "Watch the sun rise over Bali's pristine beaches, enjoy swimming in crystal clear waters, and savor a beachfront breakfast.",
      image: "/bali-white-sand-beach-tropical-paradise.jpg",
    },
    {
      id: 3,
      name: "Honeymoon Paradise",
      category: "honeymoon",
      duration: "Full Day",
      price: "$150",
      highlight: "Romantic sunset dinner, spa, private beach",
      description:
        "Perfect for couples. Private beach time, sunset dinner, couples spa treatment, and luxurious accommodations.",
      image: "/bali-honeymoon-romantic-sunset-couple.jpg",
    },
    {
      id: 4,
      name: "Adventure Mountain Trek",
      category: "adventure",
      duration: "6 hours",
      price: "$95",
      highlight: "Hiking, waterfalls, swimming",
      description:
        "Trek to scenic waterfalls, experience mountain views, and swim in natural pools surrounded by jungle.",
      image: "/bali-tropical-beach-sunset-landscape.jpg",
    },
    {
      id: 5,
      name: "Crater Lake Explorer",
      category: "full-day",
      duration: "10 hours",
      price: "$120",
      highlight: "Mount Batur, breakfast with views",
      description:
        "Early morning ascent of Mount Batur to watch sunrise, then explore the volcanic crater and mountain temples.",
      image: "/ubud-rice-terraces-sunset-bali.jpg",
    },
    {
      id: 6,
      name: "Custom Private Tour",
      category: "custom",
      duration: "Flexible",
      price: "Custom",
      highlight: "Personalized itinerary",
      description:
        "Create your own Bali experience. Our team customizes tours based on your interests and preferences.",
      image: "/bali-white-sand-beach-tropical-paradise.jpg",
    },
  ]

  const filteredTours = selectedCategory === "all" ? tours : tours.filter((tour) => tour.category === selectedCategory)

  return (
    <main className="min-h-screen bg-neutral-50">
      <Navbar />
      <WhatsAppButton />

      {/* Page Header */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-accent/5 to-neutral-50">
        <div className="max-w-7xl mx-auto space-y-4">
          <h1 className="font-serif text-5xl font-bold text-neutral-900">Tour Packages</h1>
          <p className="text-lg text-neutral-600">Discover our carefully curated selection of Bali experiences</p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm font-medium text-neutral-700 mb-4">Filter by Category</p>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-neutral-50"
                    : "bg-white border border-neutral-300 text-neutral-700 hover:border-primary"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1).replace("-", " ")}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {filteredTours.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-neutral-600 text-lg">No tours found in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTours.map((tour) => (
                <div
                  key={tour.id}
                  className="bg-white rounded-lg overflow-hidden shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="h-56 overflow-hidden">
                    <img
                      src={tour.image || "/placeholder.svg"}
                      alt={tour.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <p className="text-xs text-primary font-bold uppercase tracking-widest mb-2">
                        {tour.category.replace("-", " ")}
                      </p>
                      <h3 className="font-serif text-2xl font-bold text-neutral-900">{tour.name}</h3>
                    </div>

                    <div className="flex justify-between text-sm text-neutral-600">
                      <span>{tour.duration}</span>
                      <span className="font-semibold text-primary">{tour.price}</span>
                    </div>

                    <p className="text-sm font-medium text-neutral-700">{tour.highlight}</p>

                    <p className="text-neutral-600 text-sm leading-relaxed">{tour.description}</p>

                    <a
                      href="https://wa.me/1234567890"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary-light transition-colors pt-2"
                    >
                      Book Now
                      <ChevronRight size={18} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <h2 className="font-serif text-4xl font-bold text-neutral-900">Need a Custom Tour?</h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Can't find what you're looking for? Contact us via WhatsApp to create a personalized Bali experience.
          </p>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-primary text-neutral-50 rounded hover:bg-primary-light transition-colors font-medium"
          >
            Chat with Us
            <ChevronRight size={20} className="ml-2" />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
