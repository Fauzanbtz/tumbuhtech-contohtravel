"use client"

import type React from "react"

import { useState } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { Mail, MapPin, Phone, Clock } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Thank you for your message! We'll get back to you soon.")
    setFormData({ firstName: "", lastName: "", email: "", message: "" })
  }

  return (
    <main className="min-h-screen bg-neutral-50">
      <Navbar />
      <WhatsAppButton />

      {/* Page Header */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-accent/5 to-neutral-50">
        <div className="max-w-7xl mx-auto space-y-4">
          <h1 className="font-serif text-5xl font-bold text-neutral-900">Contact Us</h1>
          <p className="text-lg text-neutral-600">Get in touch with our team to plan your Bali adventure</p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold text-neutral-900 mb-8">Get In Touch</h2>
              <p className="text-neutral-600 mb-8">
                Have questions? Our team is here to help. Reach out via any of the channels below.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-6">
              <div className="flex gap-4">
                <Phone size={24} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">Phone</h3>
                  <p className="text-neutral-600">+62 812 345 6789</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail size={24} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">Email</h3>
                  <p className="text-neutral-600">info@balidours.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin size={24} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">Location</h3>
                  <p className="text-neutral-600">Ubud, Bali, Indonesia</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock size={24} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">Hours</h3>
                  <p className="text-neutral-600">Mon-Fri: 08:00-18:00</p>
                  <p className="text-neutral-600">Sat: 09:00-17:00</p>
                  <p className="text-neutral-600">Sun: 10:00-15:00</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center px-6 py-4 bg-primary text-neutral-50 rounded hover:bg-primary-light transition-colors font-medium mt-4"
            >
              Chat on WhatsApp
            </a>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white p-8 rounded-lg shadow-lg space-y-6">
            <h2 className="font-serif text-3xl font-bold text-neutral-900 mb-6">Send us a Message</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-neutral-900 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-neutral-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="John"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-neutral-900 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-neutral-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-900 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-neutral-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-neutral-900 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 border border-neutral-300 rounded focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                placeholder="Tell us about your trip ideas..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-4 bg-primary text-neutral-50 rounded hover:bg-primary-light transition-colors font-medium"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-neutral-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-neutral-900 mb-8 text-center">Visit Us</h2>
          <div className="h-96 bg-neutral-300 rounded-lg flex items-center justify-center">
            <p className="text-neutral-600">Google Map would be integrated here</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
