import Link from "next/link";
import Image from "next/image";
import { Github, Eye, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Project {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: string;
  github: string;
  live: string;
  featured?: boolean;
  year?: string;
}

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <div
      className={cn(
        "group relative rounded-2xl border border-border bg-card overflow-hidden",
        "hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10",
        "transition-all duration-300",
        featured && "md:col-span-2"
      )}
    >
      {/* Image */}
      <div
        className={cn(
          "relative overflow-hidden bg-accent",
          featured ? "aspect-[16/7]" : "aspect-[16/9]"
        )}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes={featured ? "(max-width: 768px) 100vw, 800px" : "(max-width: 768px) 100vw, 400px"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/90 text-primary-foreground backdrop-blur-sm">
            {project.category}
          </span>
        </div>

        {/* Year badge */}
        {project.year && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-background/80 text-foreground backdrop-blur-sm border border-border">
              {project.year}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors duration-200">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-medium rounded-lg bg-primary/10 text-primary border border-primary/20"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-2.5 py-1 text-xs font-medium rounded-lg bg-accent text-muted-foreground">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-border hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <Github size={14} />
              Code
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-border hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <Eye size={14} />
              Live
            </a>
          </div>
          <Link
            href={"/projects/" + project.slug}
            className="flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary transition-colors duration-200 group/link"
          >
            Details
            <ArrowRight
              size={14}
              className="group-hover/link:translate-x-1 transition-transform duration-200"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
