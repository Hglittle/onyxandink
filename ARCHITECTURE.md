# Architectural Implementation Plan: Boutique Tattoo Parlor Website

## 1. Project Overview & Objectives
A premium, high-conversion web application for a boutique tattoo parlor. The design will evoke trust, impeccable hygiene, and artistic mastery through a dark, moody aesthetic with high-contrast typography and buttery smooth animations.

## 2. Tech Stack & Environment
*   **Framework:** React 19 + TypeScript (Vite environment provided)
*   **Routing:** React Router (to handle multi-page architecture in the SPA)
*   **Styling:** Tailwind CSS v4
*   **UI Components:** Custom accessible components inspired by Shadcn UI (using Radix UI primitives where necessary, or headless UI)
*   **Animations:** GSAP (GreenSock Animation Platform) for scroll-triggered effects and smooth micro-interactions.
*   **Icons:** Lucide React

*(Note: The prompt requested Next.js App Router, but the current workspace is initialized with Vite. We will implement the requested architecture using React Router to achieve the same multi-page structure within the existing Vite environment, ensuring optimal performance and seamless transitions.)*

## 3. Design System
*   **Colors (60-30-10 Rule):**
    *   **Dominant (60%):** Deep Charcoal/Onyx (`#121212`)
    *   **Secondary (30%):** Crisp Alabaster White (`#F5F5F5`)
    *   **Accent (10%):** Blood Orange/Crimson (`#D9381E`)
*   **Typography:**
    *   **Headings:** 'Playfair Display' (Weight: 700). Hero: 5rem (desktop), 3rem (mobile).
    *   **Body:** 'Montserrat' (Weight: 400 & 500). Base: 1rem, Line-height: 1.6.
*   **Micro-interactions:** 120ms ease-out hover states.

## 4. File Structure
```text
/src
  /assets         # Static assets, placeholder images
  /components
    /ui           # Reusable UI components (Buttons, Modals, Accordions, Inputs)
    /layout       # Header, Footer, PageWrapper
    /sections     # Page-specific sections (Hero, ValueProps, FAQ)
  /hooks          # Custom hooks (e.g., useGSAP)
  /pages
    Home.tsx      # Hero, Value Props
    Portfolio.tsx # Masonry grid, filters, lightbox
    Studio.tsx    # Artists, hygiene protocols
    Resources.tsx # FAQ (Accordions), Aftercare guide
    Contact.tsx   # Booking form, map placeholder
  /lib            # Utility functions (cn for tailwind classes)
  App.tsx         # Routing configuration
  main.tsx        # Entry point
  index.css       # Global styles and Tailwind imports
```

## 5. Implementation Steps

### Phase 1: Setup & Design System
1.  Install dependencies: `react-router`, `gsap`, `clsx`, `tailwind-merge`, `@radix-ui/react-dialog`, `@radix-ui/react-accordion`.
2.  Configure Google Fonts (Playfair Display, Montserrat) in `index.css`.
3.  Set up Tailwind CSS theme variables for the 60-30-10 color palette.
4.  Build base UI components (`Button`, `Card`, `Modal`, `Accordion`).

### Phase 2: Core Layout & Navigation
1.  Implement the `Header` component with a sticky, blur-backdrop effect and mobile hamburger menu.
2.  Implement the `Footer` with business hours, address, and social links.
3.  Set up React Router in `App.tsx` with the 5 required routes.

### Phase 3: Page Implementation
1.  **Home Page:** Full-screen Hero with dark overlay, GSAP entrance animations, and the 3-column Value Proposition section.
2.  **Portfolio Page:** Responsive Masonry grid, category filter state, and high-res image Lightbox modal.
3.  **Studio Page:** Artist profile cards and the Sterilization/Safety section.
4.  **Resources Page:** FAQ using Accordions and a styled Aftercare guide.
5.  **Contact Page:** Responsive booking form and Google Maps embed placeholder.

### Phase 4: Polish & Animations
1.  Integrate GSAP ScrollTrigger for reveal animations on scroll.
2.  Refine micro-interactions (120ms hover states).
3.  Perform rigorous responsive testing across mobile (<768px), tablet (768px-1024px), and desktop (>1024px).
4.  Ensure accessibility (ARIA labels, keyboard navigation for modals/accordions).

## 6. Next Steps
Awaiting your confirmation to **"Proceed"**. Once confirmed, I will begin executing Phase 1 and iteratively build out the application.
