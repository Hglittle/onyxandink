import React, { useState } from "react"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Textarea } from "@/src/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      alert("Consultation request sent! We will be in touch shortly.")
    }, 1500)
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="text-center mb-24">
        <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">Book a Consultation</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
          Ready to start your next piece? Fill out the form below to request a consultation with one of our artists.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Booking Form */}
        <div className="bg-secondary/20 p-8 md:p-12 rounded-3xl border border-border">
          <h2 className="font-serif text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="w-8 h-1 bg-primary inline-block"></span>
            Consultation Request
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-sm font-medium text-foreground">First Name</label>
                <Input id="firstName" required placeholder="John" />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-sm font-medium text-foreground">Last Name</label>
                <Input id="lastName" required placeholder="Doe" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">Email Address</label>
                <Input id="email" type="email" required placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-foreground">Phone Number</label>
                <Input id="phone" type="tel" required placeholder="(555) 123-4567" />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="artist" className="text-sm font-medium text-foreground">Preferred Artist</label>
              <select 
                id="artist" 
                className="flex h-12 w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <option value="any" className="bg-background text-foreground">No Preference / First Available</option>
                <option value="elena" className="bg-background text-foreground">Elena Rossi (Realism)</option>
                <option value="marcus" className="bg-background text-foreground">Marcus Thorne (Traditional)</option>
                <option value="jax" className="bg-background text-foreground">Jax (Blackwork)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="idea" className="text-sm font-medium text-foreground">Tattoo Idea & Placement</label>
              <Textarea 
                id="idea" 
                required 
                placeholder="Describe your idea, preferred style, size (in inches), and where you want it placed on your body..."
                className="min-h-[150px]"
              />
            </div>

            <Button type="submit" size="lg" className="w-full h-14 text-lg" disabled={isSubmitting}>
              {isSubmitting ? "Sending Request..." : "Submit Request"}
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-4">
              By submitting this form, you agree to our shop policies and confirm you are at least 18 years old.
            </p>
          </form>
        </div>

        {/* Contact Info & Map */}
        <div className="space-y-12">
          <div>
            <h2 className="font-serif text-3xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-1 bg-primary inline-block"></span>
              Visit the Studio
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0 border border-border text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold mb-2">Location</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    123 Inkwell Avenue<br />
                    Creative District<br />
                    City, ST 12345
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0 border border-border text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold mb-2">Contact</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    (555) 123-4567<br />
                    booking@onyxandink.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 sm:col-span-2">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0 border border-border text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="w-full">
                  <h3 className="font-serif text-xl font-semibold mb-2">Hours of Operation</h3>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-muted-foreground max-w-md">
                    <div className="flex justify-between"><span>Monday</span> <span>Closed</span></div>
                    <div className="flex justify-between"><span>Tuesday</span> <span>11am - 8pm</span></div>
                    <div className="flex justify-between"><span>Wednesday</span> <span>11am - 8pm</span></div>
                    <div className="flex justify-between"><span>Thursday</span> <span>11am - 8pm</span></div>
                    <div className="flex justify-between"><span>Friday</span> <span>11am - 9pm</span></div>
                    <div className="flex justify-between"><span>Saturday</span> <span>11am - 9pm</span></div>
                    <div className="flex justify-between"><span>Sunday</span> <span>12pm - 6pm</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="w-full h-[400px] bg-secondary/30 rounded-3xl border border-border overflow-hidden relative group">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground">
              <MapPin className="w-12 h-12 mb-4 opacity-50" />
              <p className="font-serif text-lg">Google Maps Embed Placeholder</p>
            </div>
            {/* Actual iframe would go here */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
