import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ProjectCard } from "@/components/ui/project-card";
import { projects } from "@/lib/data";

export function Projects() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="section-padding bg-background">
      <div className="container-max">
        {/* Section header */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Featured projects
            <br />
            <span className="gradient-text">I&apos;m proud of</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            A selection of my best work — from SaaS platforms to open source
            tools. Each project represents a unique challenge and learning
            opportunity.
          </p>
        </ScrollReveal>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map((project, i) => (
            <ScrollReveal key={project.slug} delay={i * 100}>
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>

        {/* View all CTA */}
        <ScrollReveal delay={300} className="text-center mt-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-primary/5 hover:text-primary font-semibold transition-all duration-200 group"
          >
            View All Projects
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
