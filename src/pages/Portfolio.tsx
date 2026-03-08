import { useState } from "react"
import { Dialog, DialogContent, DialogTrigger } from "@/src/components/ui/dialog"
import { Button } from "@/src/components/ui/button"
import { cn } from "@/src/lib/utils"

const categories = ["All", "Traditional", "Realism", "Linework", "Xerox Grunge"]

const portfolioItems = [
  { id: 1, category: "Realism", src: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=800&auto=format&fit=crop", alt: "Realism Portrait" },
  { id: 2, category: "Traditional", src: "https://images.unsplash.com/photo-1562962230-16e4623d36e6?q=80&w=800&auto=format&fit=crop", alt: "Traditional Snake" },
  { id: 3, category: "Linework", src: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=800&auto=format&fit=crop", alt: "Fine Linework Floral" },
  { id: 4, category: "Xerox Grunge", src: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?q=80&w=800&auto=format&fit=crop", alt: "Punk Zine Style" },
  { id: 5, category: "Realism", src: "https://images.unsplash.com/photo-1572097562444-53ac33f8f10b?q=80&w=800&auto=format&fit=crop", alt: "Realism Animal" },
  { id: 6, category: "Traditional", src: "https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?q=80&w=800&auto=format&fit=crop", alt: "Traditional Dagger" },
  { id: 7, category: "Linework", src: "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?q=80&w=800&auto=format&fit=crop", alt: "Geometric Linework" },
  { id: 8, category: "Xerox Grunge", src: "https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=800&auto=format&fit=crop", alt: "Abstract Grunge" },
  { id: 9, category: "Traditional", src: "https://images.unsplash.com/photo-1590246814883-578320dd2291?q=80&w=800&auto=format&fit=crop", alt: "Traditional Rose" },
]

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredItems = activeCategory === "All"
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === activeCategory)

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="text-center mb-16">
        <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">The Work</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          A curated selection of our recent masterpieces. Filter by style to find inspiration for your next piece.
        </p>
      </div>

      {/* Filter System */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory(category)}
            className={cn(
              "rounded-full px-6 font-medium transition-all duration-300",
              activeCategory === category ? "bg-primary text-white border-primary" : "border-border hover:bg-secondary"
            )}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredItems.map((item) => (
          <Dialog key={item.id}>
            <DialogTrigger asChild>
              <div className="relative group cursor-pointer overflow-hidden rounded-xl break-inside-avoid">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                  <span className="text-white font-serif font-medium text-xl mb-2">{item.alt}</span>
                  <span className="text-primary text-sm font-semibold tracking-widest uppercase">{item.category}</span>
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none shadow-none">
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  )
}
