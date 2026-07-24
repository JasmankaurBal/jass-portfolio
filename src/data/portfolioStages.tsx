import type {
  ComponentType,
} from "react";

import AboutStage from
  "@/components/portfolio-stages/AboutStage";

import ExperienceStage from
  "@/components/portfolio-stages/ExperienceStage";

import HomeStage from
  "@/components/portfolio-stages/HomeStage";

import ProjectsStage from
  "@/components/portfolio-stages/ProjectsStage";

import SkillsStage from
  "@/components/portfolio-stages/SkillsStage";

  import EducationStage from
  "@/components/portfolio-stages/EducationStage";

import ContactStage from
  "@/components/portfolio-stages/ContactStage";
  
  

export type PortfolioStage = {
  id: string;
  label: string;
  description: string;
  component: ComponentType;
};

/*
 * =====================================================
 * MAIN SCROLL ORDER
 * =====================================================
 *
 * Website ka complete scroll order
 * sirf is array se control hoga.
 *
 * Array mein jis order mein object hai,
 * wahi screen ka order hoga.
 */
export const portfolioStages: PortfolioStage[] = [
  {
    id: "home",
    label: "Home",
    description: "Introduction",
    component: HomeStage,
  },
  {
    id: "about",
    label: "About Me",
    description: "Know my story",
    component: AboutStage,
  },
  {
    id: "skills",
    label: "Skills",
    description: "Tools and technologies",
    component: SkillsStage,
  },
  {
    id: "projects",
    label: "Projects",
    description: "Things I have built",
    component: ProjectsStage,
  },
  {
    id: "experience",
    label: "Experience",
    description: "Professional journey",
    component: ExperienceStage,
  },
  {
    id: "education",
    label: "Education",
    description: "Academic background",
    component: EducationStage,
  },
  {
    id: "contact",
    label: "Contact",
    description: "Let's connect",
    component: ContactStage,
  }
];

/*
 * =====================================================
 * FUTURE MEIN NEW SECTION ADD KARNA
 * =====================================================
 *
 * Example:
 *
 * import ContactStage from
 *   "@/components/portfolio-stages/ContactStage";
 *
 * Then array mein:
 *
 * {
 *   id: "contact",
 *   label: "Contact",
 *   description: "Let's connect",
 *   component: ContactStage,
 * }
 *
 * Bas. Scroll system automatically
 * new section ko handle karega.
 */