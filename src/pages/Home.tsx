import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Button } from "@/src/components/ui/button"
import { PenTool, ShieldCheck, Award } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const valuePropsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animations
      gsap.fromTo(
        ".hero-content > *",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.2 }
      )

      // Value Props Animations
      gsap.fromTo(
        ".value-prop-item",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: valuePropsRef.current,
            start: "top 80%",
          },
        }
      )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden -mt-24 md:-mt-28"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=2070&auto=format&fit=crop"
            alt="Tattoo artist working"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-background"></div>
        </div>

        <div className="container relative z-10 px-4 md:px-6 text-center hero-content pt-32">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-6 max-w-4xl mx-auto leading-tight">
            Ink That Tells <br className="hidden md:block" />
            <span className="text-primary italic font-light">Your Story</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-medium tracking-wide">
            Premium custom tattooing in a sterile, welcoming environment.
            Award-winning artists dedicated to bringing your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto text-lg px-8 h-14">
              <Link to="/contact">Book a Consultation</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 h-14 bg-black/20 backdrop-blur-sm border-white/20 text-white hover:bg-white/10">
              <Link to="/portfolio">View Portfolio</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section ref={valuePropsRef} className="py-24 bg-background">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">The Onyx Standard</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            <div className="value-prop-item flex flex-col items-center text-center group">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-6 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <PenTool className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-4">Custom Designs</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every piece is tailored specifically to you. We collaborate closely to ensure your tattoo is a unique masterpiece that fits your body perfectly.
              </p>
            </div>

            <div className="value-prop-item flex flex-col items-center text-center group">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-6 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-4">Top-Tier Hygiene</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your safety is our absolute priority. We strictly adhere to hospital-grade sterilization protocols and use single-use, disposable equipment.
              </p>
            </div>

            <div className="value-prop-item flex flex-col items-center text-center group">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-6 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <Award className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-4">Award-Winning Artists</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our resident artists are internationally recognized masters of their craft, specializing in diverse styles from realism to traditional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Teaser */}
      <section className="py-24 bg-secondary/30 border-t border-border">
        <div className="container px-4 md:px-6 mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">Recent Masterpieces</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-12">
            A glimpse into the latest custom creations crafted by our resident artists.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              {
                title: "Shadow Realism Portrait",
                style: "Realism",
                src: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=800&auto=format&fit=crop"
              },
              {
                title: "Bold Serpent & Dagger",
                style: "Traditional",
                src: "https://images.unsplash.com/photo-1562962230-16e4623d36e6?q=80&w=800&auto=format&fit=crop"
              },
              {
                title: "Botanical Fine Line",
                style: "Linework",
                src: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=800&auto=format&fit=crop"
              },
              {
                title: "Abstract Grunge Zine",
                style: "Xerox Grunge",
                src: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?q=80&w=800&auto=format&fit=crop"
              }
            ].map((item, i) => (
              <Link key={i} to="/portfolio" className="aspect-square overflow-hidden rounded-xl relative group cursor-pointer border border-border/50 block">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-6 text-center">
                  <span className="text-primary font-semibold text-xs tracking-widest uppercase mb-1">{item.style}</span>
                  <span className="text-white font-serif font-semibold text-base">{item.title}</span>
                </div>
              </Link>
            ))}
          </div>
          <Button asChild variant="outline" size="lg">
            <Link to="/portfolio">Explore Full Portfolio</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
