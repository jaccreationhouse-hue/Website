import { LucideIcon } from "lucide-react";

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  features: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  activities: string[];
}

export interface NavLinkItem {
  name: string;
  href: string;
  subItems?: { name: string; href: string }[];
}

export interface ValuePillar {
  title: string;
  description: string;
  iconName: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  demoUrl: string;
  technologies: string[];
  imageUrl?: string;
}

