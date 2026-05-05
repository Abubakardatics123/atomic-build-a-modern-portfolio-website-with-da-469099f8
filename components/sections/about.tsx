import Image from "next/image";
import { MapPin, Calendar, Download } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { siteConfig } from "@/lib/data";

const stats = [
  { label: "Years Experience", value: "5+" },
  { label: "Projects Completed", value: "40+" },
  { label: "Happy Clients", value: "25+" },
  { label: "Open Source Stars", value: "1.2k" },
];

export function About() {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-max">
        {/* Section header */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Crafting digital experiences
            <br />
            <span className="gradient-text">with purpose & precision</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <ScrollReveal direction="left">
            <div className="relative">
              {/* Main image */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-w-sm mx-auto lg:mx-0">
                <Image
                  src="/images/developer-portrait-professional.jpg"
                  alt={siteConfig.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -right-6 lg:right-0 bg-card border border-border rounded-xl p-4 shadow-xl backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                  <div>
                    <p className="text-xs text-muted-foreground">Status</p>
                    <p className="text-sm font-semibold">Open to Work</p>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl" />
            </div>
          </ScrollReveal>

          {/* Content side */}
          <ScrollReveal direction="right" delay={100}>
            <div className="space-y-6">
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-primary" />
                  {siteConfig.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} className="text-primary" />
                  5+ years experience
                </span>
              </div>

              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I&apos;m a passionate full-stack developer with over 5 years
                  of experience building scalable web applications. I specialize
                  in React, Next.js, and Node.js, with a strong eye for design
                  and user experience.
                </p>
                <p>
                  My journey started with a Computer Science degree, but my real
                  education came from building real products — from early-stage
                  startups to enterprise-scale systems. I&apos;ve worn many hats:
                  developer, architect, team lead, and occasional designer.
                </p>
                <p>
                  When I&apos;m not coding, you&apos;ll find me contributing to
                  open source, writing technical articles, or exploring the
                  latest in AI and developer tooling. I believe great software
                  is built at the intersection of technical excellence and
                  genuine empathy for users.
                </p>
              </div>

              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg shadow-primary/25"
              >
                <Download size={18} />
                Download Resume
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 100}>
              <div className="text-center p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 group">
                <div className="text-3xl font-bold gradient-text mb-1 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
