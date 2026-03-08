import { Link } from "react-router-dom"
import { Instagram, MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary/20 border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <span className="font-serif text-2xl font-bold tracking-tighter uppercase">Onyx & Ink</span>
            </Link>
            <p className="text-muted-foreground text-sm mb-6 max-w-xs">
              Premium custom tattooing in a sterile, welcoming environment. Ink that tells your story.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link></li>
              <li><Link to="/studio" className="hover:text-primary transition-colors">Artists & Studio</Link></li>
              <li><Link to="/resources" className="hover:text-primary transition-colors">FAQ & Aftercare</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Book an Appointment</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>123 Inkwell Avenue<br />Creative District<br />City, ST 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>booking@onyxandink.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Hours</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex justify-between"><span>Monday</span> <span>Closed</span></li>
              <li className="flex justify-between"><span>Tuesday</span> <span>11am - 8pm</span></li>
              <li className="flex justify-between"><span>Wednesday</span> <span>11am - 8pm</span></li>
              <li className="flex justify-between"><span>Thursday</span> <span>11am - 8pm</span></li>
              <li className="flex justify-between"><span>Friday</span> <span>11am - 9pm</span></li>
              <li className="flex justify-between"><span>Saturday</span> <span>11am - 9pm</span></li>
              <li className="flex justify-between"><span>Sunday</span> <span>12pm - 6pm</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Onyx & Ink Tattoo Parlor. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
