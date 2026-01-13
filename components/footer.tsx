import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-neutral-50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">Bali Tours</h3>
            <p className="text-neutral-100 text-sm leading-relaxed">
              Experience the magic of Bali with our curated travel packages designed for unforgettable moments.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/tours" className="hover:text-accent transition-colors">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-accent transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-accent transition-colors">
                  Travel Guide
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <Phone size={16} className="flex-shrink-0 mt-0.5" />
                <span>+62 812 345 6789</span>
              </li>
              <li className="flex gap-2">
                <Mail size={16} className="flex-shrink-0 mt-0.5" />
                <span>info@balidours.com</span>
              </li>
              <li className="flex gap-2">
                <MapPin size={16} className="flex-shrink-0 mt-0.5" />
                <span>Bali, Indonesia</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-4">Operating Hours</h4>
            <ul className="space-y-2 text-sm">
              <li>Mon - Fri: 08:00 - 18:00</li>
              <li>Sat: 09:00 - 17:00</li>
              <li>Sun: 10:00 - 15:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-light pt-8">
          <p className="text-center text-sm text-neutral-100">&copy; {currentYear} Bali Tours. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
