import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { skills } from "@/lib/data";

const categoryColors: Record<string, string> = {
  Frontend: "from-blue-500/20 to-indigo-500/20 border-blue-500/30",
  Backend: "from-green-500/20 to-emerald-500/20 border-green-500/30",
  "Tools & DevOps": "from-orange-500/20 to-amber-500/20 border-orange-500/30",
};

const categoryAccents: Record<string, string> = {
  Frontend: "bg-blue-500",
  Backend: "bg-green-500",
  "Tools & DevOps": "bg-orange-500",
};

const categoryTextColors: Record<string, string> = {
  Frontend: "text-blue-400",
  Backend: "text-green-400",
  "Tools & DevOps": "text-orange-400",
};

export function Skills() {
  return (
    <section id="skills" className="section-padding bg-accent/30">
      <div className="container-max">
        {/* Section header */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Tech Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Tools I work with
            <br />
            <span className="gradient-text">every day</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            A curated selection of technologies I&apos;ve mastered over the
            years, organized by domain.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((category, catIdx) => (
            <ScrollReveal key={category.category} delay={catIdx * 100}>
              <div
                className={
                  "rounded-2xl border bg-gradient-to-br p-6 h-full " +
                  (categoryColors[category.category] ||
                    "from-primary/10 to-purple-500/10 border-primary/20")
                }
              >
                <h3
                  className={
                    "text-lg font-bold mb-6 " +
                    (categoryTextColors[category.category] || "text-primary")
                  }
                >
                  {category.category}
                </h3>
                <div className="space-y-4">
                  {category.items.map((skill, skillIdx) => (
                    <ScrollReveal
                      key={skill.name}
                      delay={catIdx * 100 + skillIdx * 50}
                    >
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">
                            {skill.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1.5 bg-background/50 rounded-full overflow-hidden">
                          <div
                            className={
                              "h-full rounded-full transition-all duration-1000 " +
                              (categoryAccents[category.category] ||
                                "bg-primary")
                            }
                            style={{ width: skill.level + "%" }}
                          />
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Tech badges */}
        <ScrollReveal delay={300} className="mt-12">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-6 uppercase tracking-widest font-medium">
              Also familiar with
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                "Rust",
                "Go",
                "Kubernetes",
                "Terraform",
                "Elasticsearch",
                "RabbitMQ",
                "Kafka",
                "Three.js",
                "WebGL",
                "Svelte",
                "Astro",
                "tRPC",
                "Prisma",
                "Drizzle",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-xs font-medium rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
