import { Instagram, ShieldCheck, HeartPulse, Sparkles } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card"

const artists = [
  {
    name: "Elena Rossi",
    specialty: "Realism & Portraiture",
    bio: "With over 15 years of experience, Elena brings a fine art background to her incredibly detailed realism pieces. Her work has been featured in international tattoo magazines.",
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=800&auto=format&fit=crop",
    instagram: "@elenarossi_ink"
  },
  {
    name: "Marcus Thorne",
    specialty: "Traditional & Neo-Traditional",
    bio: "Marcus honors the roots of tattooing with bold lines and vibrant colors. His neo-traditional work blends classic motifs with modern illustrative techniques.",
    image: "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=800&auto=format&fit=crop",
    instagram: "@marcusthorne_tattoo"
  },
  {
    name: "Jax",
    specialty: "Xerox Grunge & Blackwork",
    bio: "Jax creates striking, high-contrast blackwork inspired by punk zines, brutalist architecture, and abstract expressionism. Not for the faint of heart.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
    instagram: "@jax_blackwork"
  }
]

export function Studio() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      {/* Studio Intro */}
      <div className="text-center mb-24">
        <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">The Artists</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
          Our resident artists are carefully selected for their exceptional skill, unique vision, and dedication to the craft. Meet the masters behind the ink.
        </p>
      </div>

      {/* Artist Profiles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-32">
        {artists.map((artist) => (
          <Card key={artist.name} className="overflow-hidden border-border bg-secondary/20 hover:bg-secondary/40 transition-colors duration-300">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={artist.image}
                alt={artist.name}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <CardHeader>
              <CardTitle className="text-3xl">{artist.name}</CardTitle>
              <CardDescription className="text-primary font-medium tracking-wide uppercase text-xs mt-2">
                {artist.specialty}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
                {artist.bio}
              </p>
              <a
                href={`https://instagram.com/${artist.instagram.replace('@', '')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
              >
                <Instagram className="h-4 w-4" />
                {artist.instagram}
              </a>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Hygiene & Safety Section */}
      <div className="bg-secondary/30 rounded-3xl p-8 md:p-16 border border-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">Uncompromising Safety</h2>
          <p className="text-muted-foreground text-lg mb-16 max-w-2xl mx-auto">
            We operate at the highest standards of cleanliness. Your health and safety are non-negotiable.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="bg-background/50 p-6 rounded-2xl border border-border/50 backdrop-blur-sm">
              <ShieldCheck className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-3">Hospital-Grade Sterilization</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                All non-disposable equipment is sterilized using state-of-the-art autoclaves, tested weekly by independent laboratories.
              </p>
            </div>
            <div className="bg-background/50 p-6 rounded-2xl border border-border/50 backdrop-blur-sm">
              <Sparkles className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-3">100% Single-Use</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Needles, tubes, ink caps, and protective barriers are strictly single-use and responsibly disposed of after every session.
              </p>
            </div>
            <div className="bg-background/50 p-6 rounded-2xl border border-border/50 backdrop-blur-sm">
              <HeartPulse className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-3">Licensed & Certified</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our studio is fully licensed by the Department of Health. All artists hold current Bloodborne Pathogens certifications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
