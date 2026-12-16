// src/interfaces/index.ts

import type { LucideIcon } from "lucide-react";

export interface LocalizedText {
  es: string;
  en: string;
}

export type HighlightType = "hackathon" | "volunteer" | "award" | "program" | "work";

export interface Highlight {
  id: string;
  title: LocalizedText;
  role: LocalizedText;
  period: string;
  description: LocalizedText;
  image: string;
  type: HighlightType;
  iconType: "train" | "code" | "heart" | "trophy" | "pickaxe" | "cpu" | "star";
  tags: LocalizedText[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: LucideIcon;
}

export interface Stat {
  value: string;
  numericValue: number;
  prefix?: string;
  suffix?: string;
  label: LocalizedText;
  caption?: LocalizedText;
  icon: LucideIcon;
}

export interface Skill {
  name: LocalizedText;
  icon: LucideIcon;
  color: string;
  darkColor?: string;
}

export interface SkillCategory {
  id: "frontend" | "backend" | "databases" | "tools" | "core" | "soft";
  title: LocalizedText;
  summary: LocalizedText;
  skills: Skill[];
}

export interface ProjectAction {
  label: LocalizedText;
  url: string;
  icon: LucideIcon;
  primary?: boolean;
}

export interface Project {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  synopsis?: LocalizedText;
  image: string;
  tags: string[];
  actions: ProjectAction[];
  featured?: boolean;
}

export interface Experience {
  id: string;
  role: LocalizedText;
  company: string;
  period: string;
  description: LocalizedText;
  type: "work" | "education";
}

export type CertificationType = "certification" | "course" | "education" | "program" | "work";

export interface Certification {
  id: string;
  title: LocalizedText;
  issuer: string;
  date: string;
  description: LocalizedText;
  image?: string;
  link?: string;
  type: CertificationType;
}

export interface AboutPhoto {
  src: string;
  badge: LocalizedText;
  caption: LocalizedText;
  alt: LocalizedText;
}

export interface SpecializationItem {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  example: LocalizedText;
}

export interface TeachingItem {
  id: string;
  course: LocalizedText;
  detail?: LocalizedText;
  period: string;
  iconType: "gamepad" | "code" | "database" | "network" | "layers" | "workflow" | "smartphone" | "rocket";
  isCurrent?: boolean;
}

export type TextScale = "normal" | "large" | "xlarge";
export type ColorBlindMode = "none" | "protanopia" | "deuteranopia" | "tritanopia" | "achromatopsia";
export type ContrastMode = "normal" | "high";
