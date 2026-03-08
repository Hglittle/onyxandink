import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/src/components/ui/accordion"
import { Droplets, Sun, Waves, ShieldAlert } from "lucide-react"

const faqs = [
  {
    question: "Do you accept walk-ins?",
    answer: "While we primarily operate by appointment to ensure each piece receives the time and attention it deserves, we occasionally have same-day availability. We recommend calling ahead or checking our Instagram stories for walk-in announcements."
  },
  {
    question: "What is your shop minimum?",
    answer: "Our shop minimum is $150. This covers the cost of our high-quality, single-use setup and ensures that even the smallest pieces are executed with the utmost care and precision."
  },
  {
    question: "How old do I need to be to get a tattoo?",
    answer: "You must be at least 18 years old. We require a valid, government-issued photo ID (driver's license, passport, or state ID) at the time of your appointment. No exceptions, even with parental consent."
  },
  {
    question: "How should I prepare for my appointment?",
    answer: "Get a good night's sleep, eat a solid meal 1-2 hours before your appointment, and stay hydrated. Avoid alcohol and blood-thinning medications for 24 hours prior. Wear comfortable clothing that allows easy access to the area being tattooed."
  },
  {
    question: "Do you do cover-ups or re-works?",
    answer: "Yes, our artists are highly skilled in cover-ups and re-works. However, these require an in-person consultation to assess the existing tattoo, discuss your goals, and determine what is realistically achievable."
  }
]

export function Resources() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="text-center mb-24">
        <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">Client Resources</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
          Everything you need to know before your appointment and how to care for your new ink.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* FAQ Section */}
        <div>
          <h2 className="font-serif text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="w-8 h-1 bg-primary inline-block"></span>
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-serif text-lg hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Aftercare Guide */}
        <div className="bg-secondary/20 p-8 md:p-12 rounded-3xl border border-border">
          <h2 className="font-serif text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="w-8 h-1 bg-primary inline-block"></span>
            Aftercare Guide
          </h2>
          <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
            Your tattoo is an open wound. Proper aftercare is crucial for healing and ensuring the longevity of your artwork. Follow these instructions carefully.
          </p>

          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center shrink-0 border border-border text-primary">
                <Droplets className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold mb-2">Cleaning (Days 1-14)</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Remove the bandage after 2-4 hours. Gently wash the tattoo with warm water and an unscented, antibacterial soap (like Dial Gold). Pat dry with a clean paper towel. Do not rub.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center shrink-0 border border-border text-primary">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold mb-2">Moisturizing</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Apply a very thin layer of Aquaphor or an unscented lotion (like Lubriderm) 2-3 times a day. Do not over-moisturize; the tattoo needs to breathe.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center shrink-0 border border-border text-primary">
                <Sun className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold mb-2">Sun Exposure</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Keep your new tattoo out of direct sunlight for at least 2-3 weeks. Once fully healed, always apply a high-SPF sunscreen to prevent fading.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center shrink-0 border border-border text-primary">
                <Waves className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold mb-2">Water & Submersion</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Showers are fine, but do not soak your tattoo. Avoid baths, swimming pools, hot tubs, and the ocean for at least 2-3 weeks to prevent infection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
