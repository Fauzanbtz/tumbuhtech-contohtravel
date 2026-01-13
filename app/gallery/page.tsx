"use client"

import { useState } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { X } from "lucide-react"

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[number] | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("all")

  const galleryImages = [
    { id: 1, category: "beach", title: "Pristine Bali Beach", image: "/bali-white-sand-beach-tropical-paradise.jpg" },
    { id: 2, category: "nature", title: "Tegallalang Rice Terraces", image: "/ubud-rice-terraces-sunset-bali.jpg" },
    { id: 3, category: "culture", title: "Ancient Temple", image: "/bali-ancient-temple.jpg" },
    { id: 4, category: "activities", title: "Water Sports", image: "/bali-tropical-beach-sunset-landscape.jpg" },
    { id: 5, category: "beach", title: "Sunset Cliffs", image: "/bali-honeymoon-romantic-sunset-couple.jpg" },
    { id: 6, category: "nature", title: "Mountain Views", image: "/ubud-rice-terraces-sunset-bali.jpg" },
    { id: 7, category: "culture", title: "Local Crafts", image: "/bali-white-sand-beach-tropical-paradise.jpg" },
    { id: 8, category: "activities", title: "Scuba Diving", image: "/bali-tropical-beach-sunset-landscape.jpg" },
    { id: 9, category: "beach", title: "Golden Hour", image: "/bali-honeymoon-romantic-sunset-couple.jpg" },
  ]

  const categories = ["all", "beach", "nature", "culture", "activities"]
  const filteredImages =
    selectedCategory === "all" ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory)

  return (
    <main className="min-h-screen bg-neutral-50">
      <Navbar />
      <WhatsAppButton />

      {/* Page Header */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-accent/5 to-neutral-50">
        <div className="max-w-7xl mx-auto space-y-4">
          <h1 className="font-serif text-5xl font-bold text-neutral-900">Gallery</h1>
          <p className="text-lg text-neutral-600">Discover the beauty of Bali through our lens</p>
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
                className={`px-4 py-2 rounded text-sm font-medium transition-all ${selectedCategory === category
                    ? "bg-primary text-neutral-50"
                    : "bg-white border border-neutral-300 text-neutral-700 hover:border-primary"
                  }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((img) => (
              <div
                key={img.id}
                className="group relative h-64 sm:h-72 rounded-lg overflow-hidden cursor-pointer shadow hover:shadow-lg transition-all duration-300"
                onClick={() => setSelectedImage(img)}
              >
                <img
                  src={img.image || "/placeholder.svg"}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white font-semibold p-4">{img.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors"
              aria-label="Close"
            >
              <X size={32} />
            </button>
            <img
              src={selectedImage.image || "/placeholder.svg"}
              alt={selectedImage.title}
              className="w-full h-full object-contain rounded-lg"
            />
            <p className="text-white text-center mt-4 font-semibold">{selectedImage.title}</p>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <h2 className="font-serif text-4xl font-bold text-neutral-900">Inspired by these moments?</h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Let us help you create your own Bali memories with our expertly crafted tours.
          </p>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-primary text-neutral-50 rounded hover:bg-primary-light transition-colors font-medium"
          >
            Plan Your Trip
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
