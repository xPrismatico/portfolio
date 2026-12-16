"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { m, AnimatePresence } from "motion/react";
import { ArrowUpRight, ChevronDown, ChevronUp, Star } from "lucide-react";
import type { Project } from "@/interfaces";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { TECH_ICONS } from "@/data/profile";
import Button from "@/components/ui/Button";
import { cn } from "@/libs/utils";
import {
  EASE_OUT_EXPO,
  PROJECT_SCENE_COOLDOWN_MS,
  PROJECT_SCENE_DURATION_MS,
  VIEWPORT_ONCE,
} from "@/config/motion";

// Code-split all 9 project SVG micro-scenes out of the initial JS bundle (0 KB until triggered!)
const ProjectSceneOverlay = dynamic(
  () => import("@/components/modules/ProjectSceneOverlay"),
  { ssr: false }
);

interface ProjectCardProps {
  project: Project;
  index?: number;
  isExpandedBatch?: boolean;
}

const DARK_INVERT_ICONS = new Set(["Next.js", "Unity"]);

export default function ProjectCard({
  project,
  index = 0,
  isExpandedBatch = false,
}: ProjectCardProps) {
  const { language, t } = useLanguage();
  const { reduceMotion } = useAccessibility();
  const [showSynopsis, setShowSynopsis] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const [isScenePlaying, setIsScenePlaying] = useState(false);
  const [sceneRunId, setSceneRunId] = useState(0);
  const timerRef = useRef<number | null>(null);
  const cooldownUntilRef = useRef(0);

  // Strict 10-second cooldown respected on BOTH mouse hover and mobile tap
  const triggerScene = useCallback(() => {
    if (reduceMotion) return;
    const now = performance.now();
    if (isScenePlaying || now < cooldownUntilRef.current) return;

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    setSceneRunId((prev) => prev + 1);
    setIsScenePlaying(true);

    timerRef.current = window.setTimeout(() => {
      setIsScenePlaying(false);
      cooldownUntilRef.current = performance.now() + PROJECT_SCENE_COOLDOWN_MS;
      timerRef.current = null;
    }, PROJECT_SCENE_DURATION_MS);
  }, [reduceMotion, isScenePlaying]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCardPointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") {
      triggerScene();
    }
  };

  const handleCardClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("a, button")) return;
    triggerScene();
  };

  const staggerDelay = isExpandedBatch ? (index % 3) * 0.08 : (index % 3) * 0.09;

  return (
    <m.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.55, delay: staggerDelay, ease: EASE_OUT_EXPO }}
      className="h-full"
    >
      <article
        onPointerEnter={handleCardPointerEnter}
        onClick={handleCardClick}
        className="project-card-surface group relative flex h-full flex-col overflow-hidden rounded-2xl"
      >
        {/* Media Container (always clean & unobstructed, no extra sparkle icon) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted shrink-0">
          {!imageLoaded && (
            <div aria-hidden="true" className="absolute inset-0 animate-shimmer" />
          )}

          <Image
            src={project.image}
            alt={project.title[language]}
            fill
            quality={80}
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onLoad={() => setImageLoaded(true)}
            className={cn(
              "object-cover transition-transform duration-700 ease-out group-hover:scale-105",
              imageLoaded ? "opacity-100" : "opacity-0"
            )}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
          />

          {project.featured && (
            <div className="absolute top-3 right-3 z-10">
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/40 bg-slate-950/90 px-2.5 py-1 text-xs font-semibold text-amber-300 shadow-sm">
                <Star className="h-3 w-3 fill-amber-300" aria-hidden="true" />
                {t.sections.projects.featured}
              </span>
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="text-lg sm:text-xl font-bold text-foreground leading-snug transition-colors duration-300 group-hover:text-primary-text">
            {project.title[language]}
          </h3>

          {/* High-contrast Technology Tags */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => {
              const iconPath = TECH_ICONS[tag] || null;
              const invertInDark = DARK_INVERT_ICONS.has(tag);

              return (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/75 px-2.5 py-1 text-xs font-medium text-foreground/85"
                >
                  {iconPath && (
                    <Image
                      src={iconPath}
                      alt=""
                      aria-hidden="true"
                      width={14}
                      height={14}
                      className={cn("h-3.5 w-3.5 object-contain", invertInDark && "dark:invert")}
                    />
                  )}
                  <span>{tag}</span>
                </span>
              );
            })}
          </div>

          {/* Description Area — Scoped Micro-Story Animation Plays Strictly Here */}
          <div className="relative mt-4 min-h-[7.25rem] flex-1">
            <p
              className={cn(
                "text-sm text-muted-foreground leading-relaxed transition-opacity duration-200",
                isScenePlaying && !reduceMotion ? "opacity-0" : "opacity-100"
              )}
            >
              {project.description[language]}
            </p>

            <AnimatePresence>
              {isScenePlaying && !reduceMotion && (
                <ProjectSceneOverlay
                  key={`${project.id}-${sceneRunId}`}
                  projectId={project.id}
                />
              )}
            </AnimatePresence>
          </div>

          {/* Optional Collapsible Synopsis (Games) */}
          {project.synopsis && (
            <div className="mt-3.5">
              <button
                type="button"
                onClick={() => setShowSynopsis((prev) => !prev)}
                aria-expanded={showSynopsis}
                className="inline-flex items-center gap-1.5 rounded-lg py-1 text-xs font-semibold text-primary-text hover:underline cursor-pointer"
              >
                <span>
                  {showSynopsis
                    ? t.sections.projects.hideSynopsis
                    : t.sections.projects.readSynopsis}
                </span>
                {showSynopsis ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              <AnimatePresence initial={false}>
                {showSynopsis && (
                  <m.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    className="overflow-hidden"
                  >
                    <p className="mt-2 rounded-xl border-l-2 border-primary bg-muted/60 p-3 text-xs sm:text-sm italic text-muted-foreground leading-relaxed">
                      {project.synopsis[language]}
                    </p>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* High-Visibility Action Buttons (always 100% visible & clickable) */}
          <div className="mt-auto pt-5 flex flex-col gap-2">
            {(() => {
              const primaryAction =
                project.actions.find((a) => a.primary) || project.actions[0];
              const secondaryActions = project.actions.filter((a) => a !== primaryAction);
              const PrimaryIcon = primaryAction.icon;

              return (
                <>
                  <a
                    href={primaryAction.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full"
                  >
                    <Button
                      variant="primary"
                      size="sm"
                      className="group/btn w-full justify-between px-4 min-h-11"
                    >
                      <span className="inline-flex items-center gap-2">
                        <PrimaryIcon
                          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/btn:scale-110 group-hover/btn:-rotate-6"
                          aria-hidden="true"
                        />
                        <span>{primaryAction.label[language]}</span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                        aria-hidden="true"
                      />
                    </Button>
                  </a>

                  {secondaryActions.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {secondaryActions.map((action) => {
                        const SecIcon = action.icon;
                        return (
                          <a
                            key={action.url}
                            href={action.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block flex-1 min-w-[8.25rem]"
                          >
                            <Button
                              variant="outline"
                              size="sm"
                              className="group/sec w-full px-3 min-h-10"
                            >
                              <SecIcon
                                className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/sec:scale-110 group-hover/sec:rotate-6"
                                aria-hidden="true"
                              />
                              <span>{action.label[language]}</span>
                            </Button>
                          </a>
                        );
                      })}
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        </div>
      </article>
    </m.div>
  );
}
