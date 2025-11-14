import Link from "next/link"
import { Instagram, Facebook, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Company</h4>
            <ul className="space-y-2 text-background/80 text-sm">
              <li>
                <Link href="#" className="hover:text-background transition">
                  About us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition">
                  Team
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Contact</h4>
            <ul className="space-y-2 text-background/80 text-sm">
              <li>
                <Link href="#" className="hover:text-background transition">
                  Help & Support
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition">
                  Partner with us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition">
                  Ride with us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Legal</h4>
            <ul className="space-y-2 text-background/80 text-sm">
              <li>
                <Link href="#" className="hover:text-background transition">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition">
                  Refund & Cancellation
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Follow Us and Newsletter */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Follow Us</h4>
            <div className="flex gap-4">
              <Link href="#" className="text-background/80 hover:text-background transition">
                <Instagram size={20} />
              </Link>
              <Link href="#" className="text-background/80 hover:text-background transition">
                <Facebook size={20} />
              </Link>
              <Link href="#" className="text-background/80 hover:text-background transition">
                <Twitter size={20} />
              </Link>
            </div>

            <div className="mt-6 pt-4 border-t border-background/20">
              <p className="text-sm text-background/80 mb-2">Receive exclusive offers in your mailbox</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter Your email"
                  className="flex-1 px-3 py-2 rounded-lg bg-background/20 text-background placeholder-background/60 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
                <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition text-sm">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
