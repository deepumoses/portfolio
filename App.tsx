/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import NumberFlow, { NumberFlowGroup } from '@number-flow/react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Mail,
  Send,
  ArrowRight,
  Copy,
  Check,
  ArrowUpRight,
  Phone,
  Code2,
  Github,
  BookOpen,
} from 'lucide-react';
import ProjectCard from './components/ArtistCard';
import StaggeredMenu from './components/StaggeredMenu';
import MagicBento from './components/MagicBento';
import ProgressiveBlur from './components/ProgressiveBlur';
import ScrollStack, { ScrollStackItem } from './components/ScrollStack';
import TechStackIcon from './components/TechStackIcon';
import { Project } from './types';

import agenticAiImg from './src/assets/images/project_agentic_ai_1794820956429.jpg';
import ecommerceScaleImg from './src/assets/images/project_ecommerce_scale_1794820955910.jpg';
import techWritingImg from './src/assets/images/project_tech_writing_1794820956951.jpg';
import telecomSystemsImg from './src/assets/images/project_telecom_systems_1794820957590.jpg';

const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Amazon Concessions Platform',
    category: 'Enterprise & Cloud',
    filterKey: 'enterprise',
    year: 'Nov 2022 – Present',
    image: ecommerceScaleImg,
    summary:
      'Full-stack web applications and high-availability AWS microservices across 36+ countries and 22 business lines, impacting 100M+ customers.',
    description:
      "Engineered global-scale frontend applications and mission-critical AWS backend services for Amazon's Concessions business. Led 20+ feature launches, legacy and strict TypeScript migrations, latency optimizations, and end-to-end telemetry for DAG-based backend workflows.",
    stack: ['ReactJS', 'TypeScript', 'Java', 'AWS Lambda', 'DynamoDB', 'Amazon S3'],
    outcomes: [
      'Impacted 100M+ customers across 36+ countries and 22 business lines',
      'Led 20+ feature launches, legacy migrations, typestrict migrations, and latency gains',
      'Architected mission-critical AWS services with Java, AWS Lambda, DynamoDB, S3, and end-to-end DAG telemetry',
    ],
  },
  {
    id: '2',
    title: 'Agentic Developer Workflows',
    category: 'AI & Automation',
    filterKey: 'ai',
    year: '2024 – Present',
    image: agenticAiImg,
    summary:
      'Spearheading AI-assisted engineering adoption, custom agents, and spec-driven workflows to accelerate delivery and on-call.',
    description:
      'Championed AI-assisted engineering across teams by introducing Claude Code, custom agents, and spec-driven workflow automation—accelerating feature delivery, legacy TypeScript migrations, and operational on-call triage.',
    stack: ['Claude Code', 'Spec-Driven Dev', 'Workflow Automation', 'Kiro', 'Cline'],
    outcomes: [
      'Spearheaded custom agent workflows and AI adoption across engineering teams',
      'Improved on-call diagnostics and reduced repetitive operational toil via automation',
      'Paired GitHub Copilot, Kiro, and Cline with structured spec-driven development practices',
    ],
  },
  {
    id: '3',
    title: 'Verizon Device Onboarding Apps',
    category: 'E-Commerce & Accessibility',
    filterKey: 'ecommerce',
    year: 'Mar 2020 – Oct 2022',
    image: telecomSystemsImg,
    summary:
      'Three end-to-end e-commerce applications for device onboarding, migrating 15+ pages to lift conversion rates by 20%.',
    description:
      'Developed three complete e-commerce applications at Verizon enabling seamless customer device onboarding. Enforced strict web accessibility standards, migrated legacy architecture across 15+ pages, translated 100+ UI/UX designs, and mentored five junior engineers.',
    stack: ['ReactJS', 'Redux', 'Web Performance', 'Accessibility', 'Figma'],
    outcomes: [
      'Migrated legacy architecture across 15+ web pages, driving a 20% increase in conversion rates',
      'Translated 100+ UI/UX designs into pixel-perfect, accessible production interfaces',
      'Mentored 5 junior engineers while enforcing web performance and accessibility standards',
    ],
  },
  {
    id: '4',
    title: 'RBI Mortgage Self-Service Portal',
    category: 'Mortgage Banking Solutions',
    filterKey: 'ecommerce',
    year: 'Jul 2016 – Mar 2020',
    image: techWritingImg,
    summary:
      'Mortgage Self-Service web application built at Infosys for RBI mortgage services inside an Agile delivery team.',
    description:
      'Built a production Mortgage Self-Service web application for RBI mortgage services at Infosys. Delivered reliable, cross-browser customer interfaces using semantic HTML5, CSS3, JavaScript, and jQuery within an Agile engineering workflow.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'jQuery', 'Agile Development'],
    outcomes: [
      'Built an end-to-end Mortgage Self-Service web portal for RBI mortgage workflows',
      'Delivered production-ready UI modules within iterative Agile sprint cycles',
      'Established clean front-end engineering fundamentals across enterprise banking systems',
    ],
  },
];

interface ExperienceHighlight {
  label?: string;
  text: string;
}

interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: ExperienceHighlight[];
}

const EXPERIENCE: Experience[] = [
  {
    company: 'Amazon',
    role: 'FullStack Engineer',
    period: 'November 2022 – Present',
    location: 'Hyderabad, India',
    highlights: [
      {
        label: 'Global Scale & Impact',
        text: "Engineered frontend apps & microservices for Amazon's Concessions business across 36+ countries and 22 business lines, impacting 100M+ customers.",
      },
      {
        label: 'Technical Leadership',
        text: 'Led 20+ feature launches, legacy system migrations, typestrict migrations, and latency improvements.',
      },
      {
        label: 'Backend Engineering',
        text: 'Designed mission-critical, high-availability AWS services using Java, AWS Lambda, DynamoDB, and S3 for high-volume customer service transactions and introduced end-to-end telemetry for DAG-based backend design.',
      },
      {
        label: 'AI Engineering & Productivity',
        text: 'Spearheaded Claude Code adoption, custom agents, and automated workflows to boost developer productivity and improve on-call across teams.',
      },
    ],
  },
  {
    company: 'Verizon',
    role: 'Frontend Developer',
    period: 'March 2020 – October 2022',
    location: 'Hyderabad, India',
    highlights: [
      {
        text: 'Developed 3 end-to-end e-commerce applications for seamless customer device onboarding.',
      },
      {
        text: 'Implemented web performance optimizations and enforced strict web accessibility standards.',
      },
      {
        text: 'Migrated legacy architecture across 15+ web pages, driving a 20% increase in conversion rates.',
      },
      {
        text: 'Translated 100+ UI/UX designs into pixel-perfect production code while mentoring 5 junior engineers.',
      },
    ],
  },
  {
    company: 'Infosys',
    role: 'Frontend Developer',
    period: 'July 2016 – March 2020',
    location: 'Chennai, India',
    highlights: [
      {
        label: 'Mortgage Banking Solutions',
        text: 'Built a Mortgage Self-Service web application for RBI mortgage services within an Agile team.',
      },
      {
        label: 'UI Engineering & Delivery',
        text: 'Delivered production-ready web interfaces using HTML, CSS, JavaScript, and jQuery.',
      },
    ],
  },
];

interface Pillar {
  id: string;
  index: string;
  label: string;
  title: string;
  tagline: string;
  detail: string;
  stack: string[];
  practices: string[];
}

const PILLARS: Pillar[] = [
  {
    id: 'frontend',
    index: '01',
    label: 'Frontend Architecture',
    title: 'Accessible, low-latency interfaces built to endure.',
    tagline: 'ReactJS, Next.js, TypeScript, Redux & Web Accessibility.',
    detail:
      'From translating 100+ Figma designs at Verizon to leading 20+ Amazon feature launches and typestrict migrations, every UI layer is engineered for predictable performance and inclusive accessibility.',
    stack: ['ReactJS', 'Next.js', 'TypeScript', 'Redux', 'shadcn', 'Figma'],
    practices: [
      'ReactJS, Next.js, TypeScript, Redux, and shadcn component systems',
      'Strict web accessibility compliance, latency optimization, and CucumberJS testing',
      'Legacy architecture migrations driving measurable conversion and reliability gains',
    ],
  },
  {
    id: 'backend',
    index: '02',
    label: 'Backend & AWS',
    title: 'High-availability AWS microservices & DAG telemetry.',
    tagline: 'Java, Node.js, GraphQL, AWS Lambda, DynamoDB & S3.',
    detail:
      'Beyond the browser, I design and operate resilient serverless and Java microservices powering high-volume customer service transactions across 36+ countries and 22 business lines.',
    stack: ['Java', 'Node.js', 'GraphQL', 'AWS Lambda', 'Serverless Architecture'],
    practices: [
      'Java, Node.js, GraphQL, and REST APIs for distributed AWS services',
      'Serverless AWS architecture with AWS Lambda, DynamoDB, and Amazon S3',
      'End-to-end telemetry across DAG-based backend orchestration workflows',
    ],
  },
  {
    id: 'agentic',
    index: '03',
    label: 'Agentic AI Systems',
    title: 'Spec-driven workflows & custom engineering automation.',
    tagline: 'Claude Code, Kiro, Cline & GitHub Copilot across teams.',
    detail:
      'Spearheading practical AI-assisted engineering across teams—turning written specifications into repeatable, verifiable workflows that accelerate shipping and improve on-call health.',
    stack: ['Claude Code', 'GitHub Copilot', 'Cline', 'Git'],
    practices: [
      'Custom agent workflows and spec-driven development templates across teams',
      'Automated on-call triage, CI/CD verification, and legacy migration tooling',
      'Pragmatic adoption of Claude Code, Kiro, Cline, and GitHub Copilot',
    ],
  },
];

interface SkillGroup {
  category: string;
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    items: ['JavaScript', 'Java', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frontend Engineering',
    items: ['ReactJS', 'Redux', 'Next.js', 'shadcn', 'TypeScript', 'Accessibility', 'cucumberjs'],
  },
  {
    category: 'Backend Engineering',
    items: ['GraphQL', 'Node.js', 'Java', 'REST APIs', 'Microservices'],
  },
  {
    category: 'Cloud & AWS',
    items: ['AWS Lambda', 'DynamoDB', 'Amazon S3', 'Serverless Architecture', 'Vercel'],
  },
  {
    category: 'Agentic AI & AI-Assisted Engineering',
    items: [
      'Claude Code',
      'Spec-Driven Development',
      'Workflow Automation',
      'GitHub Copilot',
      'Kiro',
      'Cline',
    ],
  },
  {
    category: 'Developer Tools & Practices',
    items: ['Git', 'CI/CD', 'Figma', 'Agile Development'],
  },
];

const MARQUEE_ITEMS = [
  'Amazon Concessions',
  '36+ Countries',
  '100M+ Customers',
  'Mission-Critical AWS Services',
  'Verizon E-Commerce',
  '+20% Conversion Lift',
  'React & TypeScript',
  'Spec-Driven AI Workflows',
];

type FilterValue = 'all' | 'enterprise' | 'ai' | 'ecommerce';

const FILTER_OPTIONS: Array<{ value: FilterValue; label: string }> = [
  { value: 'all', label: 'All works' },
  { value: 'enterprise', label: 'Enterprise & Cloud' },
  { value: 'ai', label: 'AI & Automation' },
  { value: 'ecommerce', label: 'E-Commerce & FinTech' },
];

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [activePillarId, setActivePillarId] = useState<string>('frontend');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showTopBlur, setShowTopBlur] = useState(false);
  const [showBottomBlur, setShowBottomBlur] = useState(true);

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const proofRef = useRef<HTMLDivElement>(null);
  const isProofInView = useInView(proofRef, { once: true, amount: 0.2 });
  const credentialsRef = useRef<HTMLDivElement>(null);
  const isCredentialsInView = useInView(credentialsRef, { once: true, amount: 0.3 });

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterKey === activeFilter);

  const activePillar = PILLARS.find((p) => p.id === activePillarId) || PILLARS[0];

  const navigateProject = (direction: 'next' | 'prev') => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % PROJECTS.length
        : (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIndex]);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        return;
      }
      if (!selectedProject) return;
      if (e.key === 'ArrowLeft') navigateProject('prev');
      if (e.key === 'ArrowRight') navigateProject('next');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  useEffect(() => {
    const updateScrollBlurs = () => {
      const scrollY = window.scrollY;
      const viewportH = window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      setShowTopBlur(scrollY > 36);
      setShowBottomBlur(scrollY + viewportH < docH - 48);
    };

    updateScrollBlurs();
    window.addEventListener('scroll', updateScrollBlurs, { passive: true });
    window.addEventListener('resize', updateScrollBlurs, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollBlurs);
      window.removeEventListener('resize', updateScrollBlurs);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 68;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('sonicdeepak@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      window.location.href = 'mailto:sonicdeepak@gmail.com';
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const subject = `Portfolio Inquiry from ${formData.name}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    const mailtoLink = `mailto:sonicdeepak@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setTimeout(() => {
      window.location.href = mailtoLink;
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 5000);
    }, 300);
  };

  const menuItems = [
    {
      label: 'Systems',
      ariaLabel: 'Jump to Systems and Architecture',
      link: '#systems',
      onClick: () => scrollToSection('systems'),
    },
    {
      label: 'Work',
      ariaLabel: 'Jump to Selected Works',
      link: '#work',
      onClick: () => scrollToSection('work'),
    },
    {
      label: 'Experience',
      ariaLabel: 'Jump to Work Experience',
      link: '#experience',
      onClick: () => scrollToSection('experience'),
    },
    {
      label: 'Skills',
      ariaLabel: 'Jump to Skills and Education',
      link: '#skills',
      onClick: () => scrollToSection('skills'),
    },
    {
      label: 'Contact',
      ariaLabel: 'Jump to Contact',
      link: '#contact',
      onClick: () => scrollToSection('contact'),
    },
  ];

  const socialItems = [
    { label: 'GitHub', link: 'https://github.com/deepumoses' },
    { label: 'CodePen', link: 'https://codepen.io/dpkmos' },
    { label: 'Medium', link: 'https://medium.com/@dpkmos' },
    { label: 'Email', link: 'mailto:sonicdeepak@gmail.com' },
  ];

  return (
    <div className="min-h-screen pt-16 bg-white text-black selection:bg-black selection:text-white">
      {/* STAGGERED MENU NAVIGATION (Monochrome Duet) */}
      <StaggeredMenu
        position="right"
        items={menuItems}
        socialItems={socialItems}
        displaySocials={true}
        displayItemNumbering={true}
        logoText="Deepak Moses"
        onLogoClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        menuButtonColor="#000000"
        openMenuButtonColor="#000000"
        changeMenuColorOnOpen={true}
        colors={['#EFEFEF', '#000000']}
        accentColor="#5E5E5E"
        isFixed={true}
        closeOnClickAway={true}
      />

      {/* MARQUEE STRIP: Pure Black Ribbon */}
      <div
        className="h-9 bg-black text-white overflow-hidden flex items-center"
        aria-label="Engineering highlights ticker"
      >
        <div className="flex whitespace-nowrap animate-marquee will-change-transform">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((item, idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center gap-6 px-6 text-[12px] font-medium uppercase tracking-[0.06em] text-white"
                >
                  <span>{item}</span>
                  <span aria-hidden="true" className="text-[#5E5E5E]">
                    /
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <main id="top">
        {/* SECTION 1: WHITE HERO BAND */}
        <section className="py-12 md:py-20 bg-white">
          <div className="max-w-[1200px] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Editorial Column */}
              <div className="lg:col-span-7">
                <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#5E5E5E] mb-4">
                  FULLSTACK ENGINEER · AMAZON · HYDERABAD
                </p>

                <h1 className="font-display text-[36px] sm:text-[44px] lg:text-[52px] leading-[1.23] text-black text-balance">
                  Engineering resilient systems at global scale.
                </h1>

                <p className="mt-5 text-[18px] font-normal leading-[26px] text-[#5E5E5E] max-w-xl">
                  FullStack Engineer at Amazon building Concessions web apps and mission-critical AWS microservices across 36+ countries—impacting 100M+ customers while spearheading custom agents and spec-driven workflows.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('work')}
                    className="min-h-[48px] px-6 py-3 rounded-full bg-black hover:bg-[#282828] text-white text-[16px] font-medium leading-[20px] inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    <span>Explore selected work</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('experience')}
                    className="min-h-[48px] px-6 py-3 rounded-full bg-[#EFEFEF] hover:bg-[#E2E2E2] active:bg-[#E2E2E2] text-black text-[16px] font-medium leading-[20px] inline-flex items-center justify-center whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    Work experience
                  </button>
                </div>
              </div>

              {/* Right Interactive MagicBento Grid (Monochrome Black & White) */}
              <div className="lg:col-span-5">
                <MagicBento
                  cards={[
                    {
                      label: 'Amazon Concessions',
                      title: '36+ Countries',
                      description: '22 business lines at global scale',
                    },
                    {
                      label: 'AWS Microservices',
                      title: 'Serverless DAG',
                      description: 'Java, Lambda, DynamoDB & S3',
                    },
                    {
                      label: 'Verizon Onboarding',
                      title: '100+ Designs',
                      description: '3 e-commerce apps · 5 mentees',
                    },
                    {
                      label: 'AI Automation',
                      title: 'Spec-Driven',
                      description: 'Custom agents & on-call velocity',
                    },
                  ]}
                  textAutoHide={false}
                  enableStars={true}
                  enableSpotlight={true}
                  enableBorderGlow={true}
                  enableTilt={true}
                  enableMagnetism={true}
                  clickEffect={true}
                  spotlightRadius={280}
                  particleCount={10}
                  glowColor="255, 255, 255"
                />
              </div>
            </div>

            {/* Full-Width Animated NumberFlow Proof Strip */}
            <NumberFlowGroup>
              <div
                ref={proofRef}
                className="mt-14 pt-8 border-t border-[#EFEFEF] grid grid-cols-2 lg:grid-cols-4 gap-8"
              >
                <div>
                  <div className="font-display text-[36px] md:text-[44px] leading-[1.2] text-black tabular-nums">
                    <NumberFlow
                      value={isProofInView ? 100 : 0}
                      suffix="M+"
                      transformTiming={{ duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                      spinTiming={{ duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                    />
                  </div>
                  <p className="mt-1.5 text-[14px] font-normal leading-[20px] text-[#5E5E5E]">
                    Customers across 36+ countries
                  </p>
                </div>

                <div>
                  <div className="font-display text-[36px] md:text-[44px] leading-[1.2] text-black tabular-nums">
                    <NumberFlow
                      value={isProofInView ? 20 : 0}
                      suffix="+"
                      transformTiming={{ duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                      spinTiming={{ duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                    />
                  </div>
                  <p className="mt-1.5 text-[14px] font-normal leading-[20px] text-[#5E5E5E]">
                    Amazon feature launches led
                  </p>
                </div>

                <div>
                  <div className="font-display text-[36px] md:text-[44px] leading-[1.2] text-black tabular-nums">
                    <NumberFlow
                      value={isProofInView ? 20 : 0}
                      prefix="+"
                      suffix="%"
                      transformTiming={{ duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                      spinTiming={{ duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                    />
                  </div>
                  <p className="mt-1.5 text-[14px] font-normal leading-[20px] text-[#5E5E5E]">
                    Conversion lift across 15+ pages
                  </p>
                </div>

                <div>
                  <div className="font-display text-[36px] md:text-[44px] leading-[1.2] text-black tabular-nums">
                    <NumberFlow
                      value={isProofInView ? 10 : 0}
                      suffix="+"
                      transformTiming={{ duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                      spinTiming={{ duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                    />
                  </div>
                  <p className="mt-1.5 text-[14px] font-normal leading-[20px] text-[#5E5E5E]">
                    Years shipping production systems
                  </p>
                </div>
              </div>
            </NumberFlowGroup>
          </div>
        </section>

        {/* SECTION 2: POLARITY-FLIPPED BLACK BAND — SYSTEMS & ARCHITECTURE */}
        <section id="systems" className="py-16 md:py-24 bg-black text-white">
          <div className="max-w-[1200px] mx-auto px-4 md:px-8">
            <div className="max-w-2xl">
              <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#AFAFAF] mb-3">
                SYSTEMS &amp; ARCHITECTURE
              </p>
              <h2 className="font-display text-[32px] md:text-[36px] leading-[1.22] text-white text-balance">
                How complex systems stay fast and legible.
              </h2>
              <p className="mt-3 text-[16px] font-normal leading-[24px] text-[#AFAFAF]">
                Select a discipline to inspect the frontend architecture, AWS microservices, and automated AI workflows behind my production engineering.
              </p>
            </div>

            {/* Pill-Tab Toggle (36px radius) */}
            <div
              className="mt-8 flex flex-wrap items-center gap-3"
              role="tablist"
              aria-label="Engineering disciplines"
            >
              {PILLARS.map((pillar) => {
                const isSelected = pillar.id === activePillarId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`min-h-[44px] px-5 py-2.5 rounded-[36px] text-[16px] font-medium leading-[20px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-white text-black'
                        : 'bg-[#282828] text-white hover:bg-[#3A3A3A]'
                    }`}
                  >
                    {pillar.index} · {pillar.label}
                  </button>
                );
              })}
            </div>

            {/* Crisp White Content Card Inside Black Band */}
            <div className="mt-8 bg-white text-black rounded-[16px] p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <div className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#5E5E5E] mb-2">
                  DISCIPLINE {activePillar.index}
                </div>
                <h3 className="font-display text-[24px] leading-[32px] text-black">
                  {activePillar.title}
                </h3>
                <p className="mt-3 text-[16px] font-normal leading-[24px] text-[#5E5E5E]">
                  {activePillar.detail}
                </p>
                <div className="mt-6 pt-5 border-t border-[#EFEFEF] flex flex-wrap items-center gap-x-4 gap-y-2.5">
                  {activePillar.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2 text-[14px] font-medium text-black whitespace-nowrap"
                    >
                      <TechStackIcon
                        label={tech}
                        variant="light"
                        className="w-[18px] h-[18px] shrink-0"
                      />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-[#EFEFEF]">
                <div className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#5E5E5E] mb-4">
                  CORE ENGINEERING PRACTICES
                </div>
                <ul className="divide-y divide-[#EFEFEF]">
                  {activePillar.practices.map((practice, idx) => (
                    <li
                      key={idx}
                      className="py-4 first:pt-0 last:pb-0 flex items-start gap-3 text-[16px] font-normal leading-[24px] text-black"
                    >
                      <Check
                        className="w-4 h-4 text-black shrink-0 mt-1"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{practice}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: WHITE BAND — SELECTED WORKS */}
        <section id="work" className="py-16 md:py-24 bg-white">
          <div className="max-w-[1200px] mx-auto px-4 md:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#5E5E5E] mb-3">
                  SELECTED CASE STUDIES
                </p>
                <h2 className="font-display text-[32px] md:text-[36px] leading-[1.22] text-black">
                  Selected works
                </h2>
              </div>

              {/* Pill Filter Controls (Black Active / #EFEFEF Inactive) */}
              <div
                className="flex flex-wrap items-center gap-2.5"
                role="group"
                aria-label="Filter selected works by category"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeFilter === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setActiveFilter(option.value)}
                      aria-pressed={isActive}
                      className={`min-h-[44px] px-4 py-2 rounded-full text-[14px] font-medium leading-[16px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-black text-white'
                          : 'bg-[#EFEFEF] hover:bg-[#E2E2E2] text-black'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: POLARITY-FLIPPED BLACK BAND — WORK EXPERIENCE (ScrollStack) */}
        <section id="experience" className="py-16 md:py-24 bg-black text-white">
          <div className="max-w-[1200px] mx-auto px-4 md:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#AFAFAF] mb-3">
                  WORK EXPERIENCE
                </p>
                <h2 className="font-display text-[32px] md:text-[36px] leading-[1.22] text-white text-balance">
                  Ten years shipping products at scale.
                </h2>
              </div>
              <p className="text-[16px] font-normal leading-[24px] text-[#AFAFAF] max-w-sm">
                From RBI mortgage banking portals at Infosys to global Amazon Concessions systems across 36+ countries.
              </p>
            </div>

            <ScrollStack
              useWindowScroll={true}
              stackPosition={112}
              itemDistance={80}
              itemStackDistance={28}
              itemScale={0.04}
              baseScale={0.88}
              dimAmount={0.2}
              holdDistance={140}
              smoothScroll={true}
            >
              {EXPERIENCE.map((exp, expIdx) => {
                const cardThemes = [
                  'bg-white text-black border border-[#E2E2E2]',
                  'bg-[#F3F3F3] text-black border border-[#E2E2E2]',
                  'bg-[#EFEFEF] text-black border border-[#E2E2E2]',
                ];
                const cardTheme = cardThemes[expIdx % cardThemes.length];
                const indexNumber = String(expIdx + 1).padStart(2, '0');

                return (
                  <ScrollStackItem
                    key={`${exp.company}-${exp.period}`}
                    itemClassName={cardTheme}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                      <div className="lg:col-span-4">
                        <div className="flex items-center gap-2 text-[14px] font-normal text-[#5E5E5E] tabular-nums">
                          <span className="font-medium text-black">{indexNumber}</span>
                          <span aria-hidden="true">·</span>
                          <span>{exp.period}</span>
                        </div>
                        <h3 className="mt-3 font-display text-[32px] leading-[40px] text-black">
                          {exp.company}
                        </h3>
                        <div className="mt-1 text-[18px] font-medium leading-[24px] text-black">
                          {exp.role}
                        </div>
                        <div className="mt-1 text-[14px] font-normal leading-[20px] text-[#5E5E5E]">
                          {exp.location}
                        </div>
                      </div>

                      <div className="lg:col-span-8 lg:pl-8 lg:border-l lg:border-[#E2E2E2]">
                        <ul className="space-y-3.5">
                          {exp.highlights.map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-3 text-[16px] font-normal leading-[24px] text-[#5E5E5E]"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-black shrink-0 mt-2.5"
                                aria-hidden="true"
                              />
                              <span>
                                {item.label && (
                                  <strong className="font-medium text-black">
                                    {item.label}:{' '}
                                  </strong>
                                )}
                                {item.text}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </ScrollStackItem>
                );
              })}
            </ScrollStack>
          </div>
        </section>

        {/* SECTION 5: WHITE BAND — TECHNICAL CAPABILITIES & CREDENTIALS */}
        <section id="skills" className="py-16 md:py-24 bg-white">
          <div className="max-w-[1200px] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Skills Matrix */}
              <div className="lg:col-span-7">
                <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#5E5E5E] mb-3">
                  TECHNICAL CAPABILITIES
                </p>
                <h2 className="font-display text-[32px] md:text-[36px] leading-[1.22] text-black text-balance">
                  Frontend craft, AWS cloud, and agentic tooling.
                </h2>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.category}
                      className="bg-[#EFEFEF] rounded-[16px] p-6"
                    >
                      <div className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#5E5E5E] mb-4">
                        {group.category}
                      </div>
                      <ul className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="inline-flex items-center gap-2 text-[14px] font-medium leading-[20px] text-black"
                          >
                            <TechStackIcon
                              label={item}
                              variant="light"
                              className="w-[18px] h-[18px] shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Elevated Credentials Card */}
              <div className="lg:col-span-5" ref={credentialsRef}>
                <div className="bg-white rounded-[16px] p-6 md:p-8 shadow-[0_4px_16px_rgba(0,0,0,0.12)] border border-[#EFEFEF]">
                  <div className="font-display text-[52px] leading-[60px] text-black tabular-nums">
                    <NumberFlow
                      value={isCredentialsInView ? 10 : 0}
                      suffix="+"
                      transformTiming={{ duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                      spinTiming={{ duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                    />
                  </div>
                  <div className="mt-2 text-[14px] font-normal leading-[20px] text-[#5E5E5E]">
                    Years engineering production web systems
                  </div>

                  <div className="my-6 h-px bg-[#EFEFEF]" />

                  <div className="space-y-5">
                    <div>
                      <div className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#5E5E5E]">
                        Education
                      </div>
                      <div className="mt-1 font-display text-[20px] leading-[28px] text-black">
                        B.E. Computer Science
                      </div>
                      <div className="text-[14px] font-normal leading-[20px] text-[#5E5E5E] tabular-nums">
                        Sathyabama University, Chennai · 2012 – 2016
                      </div>
                    </div>

                    <div>
                      <div className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#5E5E5E]">
                        Current Role
                      </div>
                      <div className="mt-1 font-display text-[20px] leading-[28px] text-black">
                        FullStack Engineer — Amazon
                      </div>
                      <div className="text-[14px] font-normal leading-[20px] text-[#5E5E5E]">
                        Hyderabad · Concessions &amp; AWS Microservices
                      </div>
                    </div>

                    <div>
                      <div className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#5E5E5E]">
                        Direct Contact
                      </div>
                      <div className="mt-1 text-[16px] font-medium text-black tabular-nums">
                        +91 8056257970
                      </div>
                      <div className="text-[14px] font-normal text-[#5E5E5E]">
                        sonicdeepak@gmail.com
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 pt-6 border-t border-[#EFEFEF] flex flex-wrap items-center gap-2.5">
                    <a
                      href="https://github.com/deepumoses"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-4 py-2 rounded-full bg-black hover:bg-[#282828] text-white text-[14px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://codepen.io/dpkmos"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-4 py-2 rounded-full bg-[#EFEFEF] hover:bg-[#E2E2E2] text-black text-[14px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>CodePen</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://medium.com/@dpkmos"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-4 py-2 rounded-full bg-[#EFEFEF] hover:bg-[#E2E2E2] text-black text-[14px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>Medium</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: SOFT GRAY BAND — MEDIUM PROMO + CONTACT FORM */}
        <section id="contact" className="py-16 md:py-24 bg-[#F3F3F3]">
          <div className="max-w-[1200px] mx-auto px-4 md:px-8">
            {/* Polarity-Flipped Black Promo Card */}
            <div className="bg-black text-white rounded-[16px] p-6 md:p-8 mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#AFAFAF] mb-2">
                  WRITING ON MEDIUM
                </p>
                <h3 className="font-display text-[24px] leading-[32px] text-white">
                  Field notes on frontend architecture &amp; AI workflows.
                </h3>
                <p className="mt-1.5 text-[16px] font-normal leading-[24px] text-[#AFAFAF]">
                  Practical engineering write-ups on React systems, performance, and developer automation.
                </p>
              </div>
              <a
                href="https://medium.com/@dpkmos"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 py-3 rounded-full bg-white hover:bg-[#E2E2E2] text-black text-[16px] font-medium leading-[20px] inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Read on Medium</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Contact Section Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#5E5E5E] mb-3">
                  GET IN TOUCH
                </p>
                <h2 className="font-display text-[32px] md:text-[36px] leading-[1.22] text-black text-balance">
                  Building with purpose? Let&rsquo;s talk.
                </h2>
                <p className="mt-4 text-[16px] font-normal leading-[24px] text-[#5E5E5E]">
                  Open to conversations on global-scale frontend architecture, AWS serverless services, and agentic developer workflows.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="min-h-[44px] px-5 py-2.5 rounded-full bg-white hover:bg-[#E2E2E2] text-black text-[16px] font-medium leading-[20px] shadow-[0_2px_8px_rgba(0,0,0,0.08)] inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-black" />
                        <span>Copied sonicdeepak@gmail.com</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy email address</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E2E2E2] space-y-3 text-[16px] font-normal text-black">
                  <div className="flex items-center gap-3 tabular-nums">
                    <Phone className="w-4 h-4 text-[#5E5E5E] shrink-0" />
                    <span>8056257970</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#5E5E5E] shrink-0" />
                    <a href="mailto:sonicdeepak@gmail.com" className="hover:underline">
                      sonicdeepak@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-4 h-4 text-[#5E5E5E] shrink-0" />
                    <a
                      href="https://medium.com/@dpkmos"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      medium.com/@dpkmos
                    </a>
                  </div>
                </div>
              </div>

              {/* Elevated Contact Form Card (Level 2 Shadow) */}
              <form
                onSubmit={handleContactSubmit}
                className="lg:col-span-7 bg-white rounded-[16px] p-6 md:p-8 shadow-[0_4px_16px_rgba(0,0,0,0.16)] space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[14px] font-medium text-black mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full min-h-[48px] px-4 py-3 bg-[#EFEFEF] rounded-[8px] text-[16px] font-normal text-black placeholder:text-[#AFAFAF] focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[14px] font-medium text-black mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full min-h-[48px] px-4 py-3 bg-[#EFEFEF] rounded-[8px] text-[16px] font-normal text-black placeholder:text-[#AFAFAF] focus:outline-none focus:ring-2 focus:ring-black transition-shadow"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[14px] font-medium text-black mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share a brief note about your project or inquiry..."
                    className="w-full p-4 bg-[#EFEFEF] rounded-[8px] text-[16px] font-normal text-black placeholder:text-[#AFAFAF] focus:outline-none focus:ring-2 focus:ring-black transition-shadow resize-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="min-h-[48px] px-6 py-3 rounded-full bg-black hover:bg-[#282828] text-white text-[16px] font-medium leading-[20px] inline-flex items-center gap-2 transition-colors disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <span>{isSubmitting ? 'Preparing email…' : 'Send message'}</span>
                    <Send className="w-4 h-4" />
                  </button>

                  {formSubmitted && (
                    <span className="text-[14px] font-medium text-black">
                      Email draft opened in your mail client.
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 7: PURE BLACK FOOTER */}
      <footer className="bg-black text-white py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#282828]">
            <div>
              <div className="font-display text-[24px] leading-[32px] text-white">
                Deepak Moses
              </div>
              <p className="mt-3 text-[14px] font-normal leading-[20px] text-[#AFAFAF]">
                FullStack Engineer at Amazon. Engineering global web apps, AWS microservices, and automated developer workflows.
              </p>
            </div>

            <div>
              <div className="text-[16px] font-medium text-white mb-4">Navigation</div>
              <ul className="space-y-2.5 text-[14px] font-normal text-[#AFAFAF]">
                {[
                  { id: 'systems', label: 'Systems & Architecture' },
                  { id: 'work', label: 'Selected Works' },
                  { id: 'experience', label: 'Work Experience' },
                  { id: 'skills', label: 'Skills & Education' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(link.id)}
                      className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0 text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-[16px] font-medium text-white mb-4">Selected Work</div>
              <ul className="space-y-2.5 text-[14px] font-normal text-[#AFAFAF]">
                {PROJECTS.map((project) => (
                  <li key={project.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0 text-left"
                    >
                      {project.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-[16px] font-medium text-white mb-4">Connect</div>
              <ul className="space-y-2.5 text-[14px] font-normal text-[#AFAFAF]">
                <li>
                  <a
                    href="https://github.com/deepumoses"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>github.com/deepumoses</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://codepen.io/dpkmos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Code2 className="w-4 h-4" />
                    <span>codepen.io/dpkmos</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://medium.com/@dpkmos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>medium.com/@dpkmos</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:sonicdeepak@gmail.com"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>sonicdeepak@gmail.com</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-2 tabular-nums">
                  <Phone className="w-4 h-4" />
                  <span>8056257970</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] font-normal text-[#AFAFAF]">
            <span>&copy; 2026 Deepak Moses. All rights reserved.</span>
            <span>Hyderabad, India</span>
          </div>
        </div>
      </footer>

      {/* CASE STUDY MODAL (Monochrome Editorial Lightbox) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-6 bg-black/60"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-[16px] shadow-[0_4px_16px_rgba(0,0,0,0.16)]"
            >
              {/* Modal Top Bar */}
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b border-[#EFEFEF]">
                <div className="flex items-center gap-2 text-[14px] font-normal text-[#5E5E5E] tabular-nums">
                  <span>{selectedProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.year}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateProject('prev')}
                    aria-label="Previous case study"
                    className="w-10 h-10 rounded-full bg-[#EFEFEF] hover:bg-[#E2E2E2] text-black flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateProject('next')}
                    aria-label="Next case study"
                    className="w-10 h-10 rounded-full bg-[#EFEFEF] hover:bg-[#E2E2E2] text-black flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close case study"
                    className="w-10 h-10 rounded-full bg-black hover:bg-[#282828] text-white flex items-center justify-center transition-colors cursor-pointer ml-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5 bg-[#EFEFEF] p-6 flex items-center">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] md:aspect-auto md:h-full object-cover rounded-[12px]"
                  />
                </div>

                <div className="md:col-span-7 p-6 md:p-8">
                  <h3
                    id="case-study-title"
                    className="font-display text-[28px] md:text-[32px] leading-[1.22] text-black text-balance"
                  >
                    {selectedProject.title}
                  </h3>

                  <p className="mt-4 text-[16px] font-normal leading-[24px] text-[#5E5E5E]">
                    {selectedProject.description}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#EFEFEF]">
                    <div className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#5E5E5E] mb-4">
                      Key Outcomes
                    </div>
                    <ul className="space-y-3">
                      {selectedProject.outcomes.map((outcome, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-[16px] font-normal leading-[24px] text-black"
                        >
                          <Check className="w-4 h-4 text-black shrink-0 mt-1" strokeWidth={2.5} />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#EFEFEF] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      {selectedProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4B4B4B] whitespace-nowrap"
                        >
                          <TechStackIcon
                            label={tech}
                            variant="light"
                            className="w-4 h-4 shrink-0"
                          />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProject(null);
                        scrollToSection('contact');
                      }}
                      className="min-h-[44px] px-5 py-2.5 rounded-full bg-black hover:bg-[#282828] text-white text-[14px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <span>Discuss this work</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAGIC UI PROGRESSIVE SCROLL BLUR (Reduced 50% height & blur intensity) */}
      <div
        aria-hidden="true"
        className={`fixed top-16 inset-x-0 h-7 md:h-8 z-30 pointer-events-none transition-opacity duration-300 ${
          showTopBlur ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <ProgressiveBlur
          position="top"
          height="100%"
          blurLevels={[0.25, 0.5, 1, 2, 4, 6, 9, 14]}
        />
      </div>

      <div
        aria-hidden="true"
        className={`fixed bottom-0 inset-x-0 h-10 md:h-12 z-30 pointer-events-none transition-opacity duration-300 ${
          showBottomBlur ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <ProgressiveBlur
          position="bottom"
          height="100%"
          blurLevels={[0.25, 0.5, 1, 2, 4, 6, 9, 14]}
        />
      </div>
    </div>
  );
};

export default App;
