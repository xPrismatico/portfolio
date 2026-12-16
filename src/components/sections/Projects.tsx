"use client";

import { useState } from "react";
import { m, AnimatePresence } from "motion/react";
import { useLanguage } from "@/contexts/LanguageContext";
import { projectsData, socialLinks } from "@/data/profile";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectCard from "@/components/modules/ProjectCard";
import Button from "@/components/ui/Button";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { EASE_OUT_EXPO } from "@/config/motion";

const INITIAL_VISIBLE_COUNT = 6;

export default function Projects() {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  const initialProjects = projectsData.slice(0, INITIAL_VISIBLE_COUNT);
  const extraProjects = projectsData.slice(INITIAL_VISIBLE_COUNT);
  const remainingCount = extraProjects.length;

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-20 lg:py-24 bg-muted/20 border-y border-border/50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index={t.sections.projects.index}
          title={t.sections.projects.title}
          subtitle={t.sections.projects.subtitle}
        />

        {/* First 6 Projects — Always Visible */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {initialProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Remaining Projects — Revealed ONLY on clicking "Ver más" */}
        <AnimatePresence initial={false}>
          {showAll && extraProjects.length > 0 && (
            <m.div
              id="extra-projects-grid"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
              className="overflow-hidden"
            >
              <div className="mt-6 lg:mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                {extraProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    isExpandedBatch
                  />
                ))}
              </div>
            </m.div>
          )}
        </AnimatePresence>

        {/* Show More / Show Less Toggle + GitHub Archive Link */}
        <div className="mt-10 sm:mt-12 flex flex-col items-center gap-4">
          {remainingCount > 0 && (
            <Button
              variant="secondary"
              size="md"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              aria-controls="extra-projects-grid"
              className="min-w-[15rem]"
            >
              <span>
                {showAll
                  ? t.sections.projects.showLess
                  : `${t.sections.projects.showMore} (+${remainingCount})`}
              </span>
              {showAll ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </Button>
          )}

          <a
            href={socialLinks[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-primary-text transition-colors"
          >
            <span>{t.sections.projects.moreGithub}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
