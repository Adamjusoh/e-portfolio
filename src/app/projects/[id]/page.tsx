import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { NotionCallout, NotionTag, SectionHeading } from "@/components/NotionPrimitives";
import { ProjectVisual } from "@/components/ProjectVisual";
import { PROFILE } from "@/data/profile";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 pb-24 pt-8 sm:px-6 lg:pt-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 rounded px-1.5 py-1 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--ink)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>back to {PROFILE.pageTitle}</span>
      </Link>

      <div className="spatial-float mt-6 overflow-hidden rounded-[12px] bg-[var(--bg-card)] p-2">
        <ProjectVisual project={project} rounded />
      </div>

      <header className="mt-6 border-b border-[var(--border)] pb-5">
        <div className="flex flex-wrap items-center gap-2">
          {project.outcome && <NotionTag tint="amber">{project.outcome}</NotionTag>}
          <NotionTag tint="gray">{project.year}</NotionTag>
          <NotionTag tint="blue">{project.status}</NotionTag>
        </div>

        <h1 className="mt-3 font-mono text-[26px] font-bold leading-tight tracking-[-0.03em] text-[var(--ink)] sm:text-[34px]">
          {project.title}
        </h1>
        <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">{project.role}</p>
      </header>

      <div className="mt-7 space-y-7">
        <section className="space-y-2">
          <SectionHeading>overview</SectionHeading>
          <p className="max-w-[68ch] text-sm leading-relaxed text-[var(--ink-muted)]">
            {project.problemStatement}
          </p>
        </section>

        {project.securityRelevance && (
          <NotionCallout
            icon={<Sparkles className="h-4 w-4 text-[var(--accent-blue)]" />}
            title="Relevance to Digital Forensics & Network Security"
          >
            {project.securityRelevance}
          </NotionCallout>
        )}

        <section className="space-y-2.5">
          <SectionHeading>technologies</SectionHeading>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <NotionTag key={tech} tint="gray">
                {tech}
              </NotionTag>
            ))}
          </div>
        </section>

        <section className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-6">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[7px] bg-[var(--accent-blue)] px-3.5 py-2 font-mono text-xs font-medium text-white transition-all duration-150 hover:bg-[var(--accent-blue-hover)] active:scale-[0.97]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[7px] bg-[var(--ink)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--bg)] transition-all duration-150 hover:opacity-90 active:scale-[0.97]"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          <Link
            href="/portfolio/selected-career"
            className="spatial-card inline-flex items-center gap-1.5 rounded-[7px] bg-[var(--bg-card)] px-3.5 py-2 font-mono text-xs text-[var(--ink)]"
          >
            <span>See Security Relevance (Section C)</span>
          </Link>
        </section>
      </div>
    </main>
  );
}
