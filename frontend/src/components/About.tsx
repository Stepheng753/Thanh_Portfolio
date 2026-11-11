import React, { useState, useRef, useEffect } from 'react';
import {
  GraduationCap,
  Laptop,
  School,
  BookOpen,
  Languages,
} from 'lucide-react';
import { useInView } from 'motion/react';
import { TextRoll } from './ui/text-roll';
import { ExpandingCards, CardItem } from './ui/expanding-cards';

export interface AboutProps {
  storyText?: string;
  subtitle?: string;
}

const EXPERIENCES: CardItem[] = [
  {
    id: 'huflit-university',
    number: '1',
    category: 'Education',
    badge: 'Graduated 2023',
    title: 'HUFLIT University',
    subtitle: "Bachelor's Degree in English Language",
    period: 'Graduated in 2023',
    highlight: 'Academic classification: Good',
    description:
      'Completed a comprehensive 4-year degree in English Language, mastering pedagogy, linguistics, cross-cultural communication, and literature.',
    icon: <GraduationCap className="h-5 w-5" />,
    imgSrc:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    linkHref: '#',
    theme: {
      bg: 'bg-white/85 hover:bg-white/95',
      border: 'border-rose-500/20 hover:border-rose-500/40',
      borderActive: 'border-rose-500/60 ring-2 ring-rose-500/15',
      glow: 'via-rose-500',
      badgeBg: 'bg-rose-500/20 border border-rose-500/30',
      badgeText: 'text-rose-200',
      iconBg: 'bg-rose-500/20',
      iconText: 'text-rose-400',
      accent: 'text-white',
    },
  },
  {
    id: 'kyna-for-kids',
    number: '2',
    category: 'Teaching Experience',
    badge: 'Online ESL',
    title: 'Kyna for Kids',
    subtitle: 'English Teacher (Online)',
    period: 'April 2022 – April 2024',
    description:
      'Taught English online to children, teenagers, and adults, focusing on practical everyday English, TOEIC preparation, and Cambridge English qualifications.',
    icon: <Laptop className="h-5 w-5" />,
    imgSrc:
      'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=1200&q=80',
    linkHref: '#',
    theme: {
      bg: 'bg-white/85 hover:bg-white/95',
      border: 'border-purple-500/20 hover:border-purple-500/40',
      borderActive: 'border-purple-500/60 ring-2 ring-purple-500/15',
      glow: 'via-purple-500',
      badgeBg: 'bg-purple-500/20 border border-purple-500/30',
      badgeText: 'text-purple-200',
      iconBg: 'bg-purple-500/20',
      iconText: 'text-purple-400',
      accent: 'text-white',
    },
  },
  {
    id: 'vus-english',
    number: '3',
    category: 'Teaching Experience',
    badge: 'Classroom Instruction',
    title: 'VUS – Anh Văn Hội Việt Mỹ',
    subtitle: 'English Teacher (Ages 8–15)',
    period: 'December 2024 – June 2025',
    description:
      'Taught English to children and teenagers aged 8–15, helping them develop their language skills through structured lessons and engaging classroom activities.',
    icon: <School className="h-5 w-5" />,
    imgSrc:
      'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80',
    linkHref: '#',
    theme: {
      bg: 'bg-white/85 hover:bg-white/95',
      border: 'border-sky-500/20 hover:border-sky-500/40',
      borderActive: 'border-sky-500/60 ring-2 ring-sky-500/15',
      glow: 'via-sky-500',
      badgeBg: 'bg-sky-500/20 border border-sky-500/30',
      badgeText: 'text-sky-200',
      iconBg: 'bg-sky-500/20',
      iconText: 'text-sky-400',
      accent: 'text-white',
    },
  },
  {
    id: 'private-tutor',
    number: '4',
    category: 'Teaching Experience',
    badge: 'Personalized Tutoring',
    title: 'Private English Tutor',
    subtitle: 'English Tutor (Ages 6–17)',
    period: '2024 – Present',
    description:
      "Provide personalized English tutoring for students aged 6–17, with a particular focus on middle school and high school learners using Vietnam's national English curriculum.",
    icon: <BookOpen className="h-5 w-5" />,
    imgSrc:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
    linkHref: '#',
    theme: {
      bg: 'bg-white/85 hover:bg-white/95',
      border: 'border-amber-500/20 hover:border-amber-500/40',
      borderActive: 'border-amber-500/60 ring-2 ring-amber-500/15',
      glow: 'via-amber-500',
      badgeBg: 'bg-amber-500/20 border border-amber-500/30',
      badgeText: 'text-amber-200',
      iconBg: 'bg-amber-500/20',
      iconText: 'text-amber-400',
      accent: 'text-white',
    },
  },
  {
    id: 'vietnamese-tutor',
    number: '5',
    category: 'Language Tutoring',
    badge: 'Heritage & Overseas',
    title: 'Vietnamese Language Tutor',
    subtitle: 'Private Tutoring',
    period: 'Ongoing',
    description:
      'Teach Vietnamese to young learners, including children growing up outside Vietnamese-speaking environments.',
    icon: <Languages className="h-5 w-5" />,
    imgSrc:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
    linkHref: '#',
    theme: {
      bg: 'bg-white/85 hover:bg-white/95',
      border: 'border-emerald-500/20 hover:border-emerald-500/40',
      borderActive: 'border-emerald-500/60 ring-2 ring-emerald-500/15',
      glow: 'via-emerald-500',
      badgeBg: 'bg-emerald-500/20 border border-emerald-500/30',
      badgeText: 'text-emerald-200',
      iconBg: 'bg-emerald-500/20',
      iconText: 'text-emerald-400',
      accent: 'text-white',
    },
  },
];

export const About: React.FC<AboutProps> = ({
  subtitle = 'Vietnamese & English Teacher',
}) => {
  const [rollKey, setRollKey] = useState<number>(0);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(subtitleRef, { amount: 0.5 });
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (isInView) {
      setRollKey((prev) => prev + 1);
    }
  }, [isInView]);

  const handleMouseEnter = () => {
    setRollKey((prev) => prev + 1);
  };

  return (
    <section id="about" className="relative scroll-mt-16 py-20 lg:py-28 bg-[#F3D6DC] rounded-t-[40px] sm:rounded-t-[56px] lg:rounded-t-[64px] border-t border-b border-[#111111]/10">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="utility-label text-[#ef6f8e]">
              01 &bull; Education &amp; Career
            </span>
          </div>

          <h2 className="editorial-heading text-4xl sm:text-5xl md:text-6xl text-[#111111] mt-2">
            Education &amp; Experience
          </h2>

          <div className="mt-4 text-base sm:text-xl font-serif italic text-[#ef6f8e]">
            <div
              ref={subtitleRef}
              onMouseEnter={handleMouseEnter}
              className="inline-flex cursor-pointer items-center justify-center px-2 py-0.5 transition-colors duration-500 hover:text-[#111111]"
              title="Hover to replay effect"
            >
              <TextRoll key={rollKey} className="inline-block">
                {subtitle}
              </TextRoll>
            </div>
          </div>
        </div>

        {/* Expanding Cards Section */}
        <div className="flex justify-center">
          <ExpandingCards items={EXPERIENCES} defaultActiveIndex={0} />
        </div>
      </div>
    </section>
  );
};
