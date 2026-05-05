import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Contact } from "@/components/sections/contact";
import { BackToTop } from "@/components/ui/back-to-top";

/**
 * Home — single-page portfolio with five scrollable sections:
 *   1. Hero      — animated intro, typewriter role, CTA buttons, social links
 *   2. About     — bio, profile photo, stats (5+ yrs, 40+ projects, 25+ clients)
 *   3. Skills    — Frontend / Backend / Tools & DevOps proficiency bars + badges
 *   4. Projects  — featured project cards with tags, GitHub & live links
 *   5. Contact   — validated form (name, email, subject, message) → /api/contact
 */
export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Section 1 — Hero */}
      <section aria-label="Hero introduction">
        <Hero />
      </section>

      {/* Section 2 — About */}
      <section aria-label="About me">
        <About />
      </section>

      {/* Section 3 — Skills */}
      <section aria-label="Skills and tech stack">
        <Skills />
      </section>

      {/* Section 4 — Featured Projects */}
      <section aria-label="Featured projects">
        <Projects />
      </section>

      {/* Section 5 — Contact */}
      <section aria-label="Contact form">
        <Contact />
      </section>

      <BackToTop />
    </main>
  );
}
