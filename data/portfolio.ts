export interface Profile {
  name: string;
  headline: string;
  role: string;
  institution: string;
  location: string;
  email: string;
  linkedin: string;
  linkedinHandle: string;
  portraitSrc: string;
  portraitAlt: string;
  bioShort: string;
  bioParagraphs: string[];
  focusAreas: string[];
  networkStats: { label: string; value: string }[];
  telemetryHighlights: { value: string; label: string; sublabel: string }[];
  availabilityNote: string;
  siteUrl: string;
}

export interface ExperienceItem {
  slug: string;
  index: string;
  role: string;
  organization: string;
  employmentType: string;
  period: string;
  duration: string;
  location: string;
  mode: string;
  isCurrent: boolean;
  summary: string;
  highlights: string[];
  skills: string[];
  note?: string;
  category: "Media" | "Business" | "Diplomacy";
}

export interface MunConference {
  index: string;
  name: string;
  shortName: string;
  year: string;
  location: string;
  role: string;
  committee?: string;
  topic?: string;
  description: string;
  hasFullDetails: boolean;
}

export interface EducationEntry {
  id: string;
  period: string;
  institution: string;
  track: string;
  subjects: string[];
  grade?: string;
  activities?: string[];
  isCurrent: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issued?: string;
  expires?: string;
  credentialId?: string;
  skills: string[];
  note?: string;
}

export interface CourseItem {
  id: string;
  title: string;
  provider: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface LanguageItem {
  name: string;
  proficiency: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export const profile: Profile = {
  name: "Rishhii VV",
  headline: "Student at CS Academy",
  role: "Science Student · Business & Tech",
  institution: "CS Academy",
  location: "Erode, Tamil Nadu, India",
  email: "vvrishhii@gmail.com",
  linkedin: "https://in.linkedin.com/in/rishhii-vv-884820420",
  linkedinHandle: "linkedin.com/in/rishhii-vv-884820420",
  portraitSrc: "/images/rishhii-portrait-crop.jpg",
  portraitAlt: "Portrait of Rishhii VV attending a Model United Nations conference",
  bioShort:
    "Science student at CS Academy building across business, finance, technology, entrepreneurship, diplomacy, and journalism.",
  bioParagraphs: [
    "I am a Science student at CS Academy with a strong interest in business, finance, technology, entrepreneurship, and innovation. I enjoy exploring real-world problems, understanding how technology can create practical solutions, and developing skills beyond the classroom.",
    "I have participated in four Model United Nations conferences — CSMUN IV, CheMUN XVIII, HMUN India 2025, and HMUN India 2026. These experiences have strengthened my abilities in public speaking, research, negotiation, critical thinking, diplomacy, and collaborative problem-solving.",
    "Alongside academics, I contribute across business and media roles — including Vignesh Trading Company, White Rock Minerals and Additives, and TEAM-BHP.com — while pursuing certifications and learning opportunities through Cambridge English, Google Skillshop, HP LIFE, and PSAT 8/9 & PSAT 10/11.",
    "I am working towards building a well-rounded profile combining science, business, technology, communication, leadership, and innovation, with a long-term interest in management and entrepreneurship.",
  ],
  focusAreas: [
    "Business",
    "Finance",
    "Technology",
    "Entrepreneurship",
    "Innovation",
    "Diplomacy",
    "Digital Journalism",
    "Leadership",
  ],
  networkStats: [
    { label: "LinkedIn Connections", value: "117" },
    { label: "Followers", value: "120" },
    { label: "Languages Listed", value: "4" },
    { label: "Certifications", value: "4" },
  ],
  telemetryHighlights: [
    {
      value: "04",
      label: "MUN Conferences",
      sublabel: "HMUN India '25 & '26 · CheMUN · CSMUN",
    },
    {
      value: "94%",
      label: "Grade X Score",
      sublabel: "CS Academy · Class of 2026",
    },
    {
      value: "03",
      label: "Active Roles",
      sublabel: "TEAM-BHP · White Rock · Vignesh Trading",
    },
    {
      value: "04",
      label: "Certifications",
      sublabel: "Google · HP LIFE · Cambridge · PSAT",
    },
  ],
  availabilityNote: "Open to competitions, projects & collaborations",
  // Update to your live domain when deployed.
  siteUrl: "https://example.com",
};

export const navItems: NavItem[] = [
  { label: "Profile", href: "#profile" },
  { label: "Experience", href: "#experience" },
  { label: "MUN", href: "#mun" },
  { label: "Credentials", href: "#credentials" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const experiences: ExperienceItem[] = [
  {
    slug: "team-bhp-member",
    index: "01",
    role: "Member",
    organization: "TEAM-BHP.com",
    employmentType: "Freelance",
    period: "Sep 2026 – Present",
    duration: "4 mos",
    location: "India",
    mode: "Remote",
    isCurrent: true,
    category: "Media",
    summary:
      "Freelance member contributing to India's leading automotive community with a focus on digital and online journalism.",
    highlights: [
      "Contributing as a remote freelance member at TEAM-BHP.com.",
      "Applying research, structured reporting, and automotive enthusiasm across journalism formats.",
    ],
    skills: ["Journalism", "Online Journalism", "Digital Journalism"],
  },
  {
    slug: "white-rock-minerals-bde",
    index: "02",
    role: "Business Development Executive",
    organization: "White Rock Minerals and Additives",
    employmentType: "Part-time",
    period: "Jul 2026 – Present",
    duration: "6 mos",
    location: "Erode, Tamil Nadu, India",
    mode: "Hybrid",
    isCurrent: true,
    category: "Business",
    summary:
      "Part-time business development role focused on structured business data management and administration.",
    highlights: [
      "Supporting business development operations at White Rock Minerals and Additives in Erode.",
      "Building practical exposure to business data management and day-to-day business administration.",
    ],
    skills: ["Business Data Management", "Business Administration"],
  },
  {
    slug: "vignesh-trading-company",
    index: "03",
    role: "Management Intern",
    organization: "Vignesh Trading Company",
    employmentType: "Part-time",
    period: "May 2023 – Present",
    duration: "3 yrs 8 mos",
    location: "Erode, Tamil Nadu, India",
    mode: "Hybrid",
    isCurrent: true,
    category: "Business",
    summary:
      "Long-running part-time role building real-world grounding in business operations, management, and development.",
    highlights: [
      "Listed on LinkedIn as Management Intern (Part-time) since May 2023 in Erode, Tamil Nadu.",
      "Also described in profile summary as working in business development execution alongside academics.",
    ],
    skills: ["Business Development", "Operations", "Management"],
    note: "Longest-running role on profile — 3 years and 8 months alongside school studies.",
  },
  {
    slug: "hmun-india-2026",
    index: "04",
    role: "Delegate — UNDP",
    organization: "Harvard Model United Nations India 2026",
    employmentType: "Conference",
    period: "Sep 2026",
    duration: "1 mo",
    location: "Bengaluru, Karnataka, India",
    mode: "In-person",
    isCurrent: false,
    category: "Diplomacy",
    summary:
      "Represented CS Academy Erode in the UNDP committee examining Microfinance as a Tool for Development.",
    highlights: [
      "Focused on Microfinance as a Tool for Development inside the UNDP committee.",
      "Engaged in policy debates, diplomatic negotiations, and resolution drafting.",
      "Strengthened capabilities in financial policy, public speaking, critical analysis, and consensus-building.",
    ],
    skills: ["Delegation", "Debate", "Financial Policy", "Resolution Drafting"],
    note: "CS Academy Erode at HMUN India 2026",
  },
  {
    slug: "hmun-india-2025",
    index: "05",
    role: "Delegate",
    organization: "Harvard Model United Nations India 2025",
    employmentType: "Conference",
    period: "Sep 2025",
    duration: "1 mo",
    location: "Bengaluru, Karnataka, India",
    mode: "In-person",
    isCurrent: false,
    category: "Diplomacy",
    summary:
      "Represented CS Academy Erode in high-level committee debates addressing global policy challenges.",
    highlights: [
      "Conducted extensive research and presented country-specific policy perspectives.",
      "Participated in committee negotiations and contributed to practical policy solutions and resolutions.",
    ],
    skills: ["Delegation", "Debate", "Policy Research", "Negotiation"],
    note: "CS Academy Erode at HMUN INDIA 2025",
  },
];

export const munConferences: MunConference[] = [
  {
    index: "01",
    name: "Harvard Model United Nations India 2026",
    shortName: "HMUN India 2026",
    year: "Sep 2026",
    location: "Bengaluru, Karnataka",
    role: "Delegate",
    committee: "UNDP",
    topic: "Microfinance as a Tool for Development",
    description:
      "Engaged in policy debates, diplomatic negotiations, and resolution drafting with a focus on financial policy, public speaking, critical analysis, and consensus-building.",
    hasFullDetails: true,
  },
  {
    index: "02",
    name: "Harvard Model United Nations India 2025",
    shortName: "HMUN India 2025",
    year: "Sep 2025",
    location: "Bengaluru, Karnataka",
    role: "Delegate",
    description:
      "Conducted extensive research, presented country-specific perspectives, negotiated in committee, and contributed to practical policy resolutions.",
    hasFullDetails: true,
  },
  {
    index: "03",
    name: "CheMUN XVIII",
    shortName: "CheMUN XVIII",
    year: "Listed in Bio",
    location: "Details editable",
    role: "Participant",
    description:
      "One of four Model United Nations conferences cited on LinkedIn. Add committee, topic, and date inside data/portfolio.ts whenever ready.",
    hasFullDetails: false,
  },
  {
    index: "04",
    name: "CSMUN IV",
    shortName: "CSMUN IV",
    year: "Listed in Bio",
    location: "Details editable",
    role: "Participant",
    description:
      "One of four Model United Nations conferences cited on LinkedIn. Add committee, topic, and date inside data/portfolio.ts whenever ready.",
    hasFullDetails: false,
  },
];

export const education: EducationEntry[] = [
  {
    id: "cs-academy-senior",
    period: "Jun 2026 – Mar 2028",
    institution: "CS Academy",
    track: "Senior Secondary · Science & Business",
    subjects: [
      "Physics",
      "Chemistry",
      "Mathematics",
      "Entrepreneurship",
      "Business Administration",
    ],
    isCurrent: true,
  },
  {
    id: "cs-academy-secondary",
    period: "Jun 2013 – May 2026",
    institution: "CS Academy",
    track: "Foundational & Secondary Schooling",
    subjects: [
      "Mathematics",
      "Science",
      "English Language and Literature",
      "Tamil",
      "Artificial Intelligence",
    ],
    grade: "Grade X — 94%",
    activities: ["Model United Nations", "STEM club"],
    isCurrent: false,
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "google-cm360",
    title: "Campaign Manager 360 Certification",
    issuer: "Google Skillshop · Google",
    issued: "Sep 2026",
    expires: "Sep 2027",
    credentialId: "193869411",
    skills: ["Online Advertising", "Advertising"],
  },
  {
    id: "hp-life-ai",
    title: "HP LIFE AI for Business Professional Certification",
    issuer: "HP LIFE · HP",
    issued: "Sep 2026",
    skills: ["Artificial Intelligence (AI)"],
  },
  {
    id: "cambridge-english",
    title: "Cambridge English",
    issuer: "Cambridge Assessment English",
    skills: ["English Communication"],
    note: "Referenced in LinkedIn About — add exact certificate title & date in data/portfolio.ts.",
  },
  {
    id: "psat-8-9",
    title: "PSAT 8/9 & PSAT 10/11",
    issuer: "College Board",
    skills: ["Quantitative & Reading Assessment"],
    note: "Add exact dates & details in data/portfolio.ts whenever ready.",
  },
];

export const courses: CourseItem[] = [
  {
    id: "google-business-comm",
    title: "Business Communication",
    provider: "Google Skillshop",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "business-strategy",
    title: "Business & Strategy",
    subtitle: "From active roles & coursework",
    items: [
      "Business Administration",
      "Business Data Management",
      "Business Development",
      "Entrepreneurship",
      "Finance",
    ],
  },
  {
    id: "diplomacy-communication",
    title: "Diplomacy & Rhetoric",
    subtitle: "Sharpened across 4 MUNs",
    items: [
      "Public Speaking",
      "Negotiation",
      "Delegation",
      "Debate",
      "Research",
      "Critical Thinking",
      "Consensus-Building",
    ],
  },
  {
    id: "media-writing",
    title: "Media & Communication",
    subtitle: "TEAM-BHP & Google Skillshop",
    items: [
      "Digital Journalism",
      "Online Journalism",
      "Journalism",
      "Business Communication",
    ],
  },
  {
    id: "tech-marketing",
    title: "Technology & Growth",
    subtitle: "Certifications & STEM base",
    items: [
      "Artificial Intelligence (AI)",
      "Online Advertising",
      "Advertising",
      "Campaign Manager 360",
    ],
  },
];

export const languages: LanguageItem[] = [
  { name: "English", proficiency: "Professional working proficiency" },
  { name: "French", proficiency: "Elementary proficiency" },
];
