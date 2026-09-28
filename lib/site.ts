export const SITE = {
  name: "Sohee Kim",
  nameKo: "김소희",
  role: "UI/UX Designer",
  location: "Seoul, KR",
  email: "sooooo4645@gmail.com",
  // TODO: LinkedIn / Behance 등 실제 링크를 채우면 푸터에 자동으로 노출됩니다.
  socials: [] as { label: string; href: string }[],
  // TODO: 이력서 파일 또는 링크 확정 필요. 비워두면 네비바의 "AVAILABLE FOR WORK"가 링크로 동작하지 않습니다.
  resumeUrl: "",
}

export type Project = {
  slug: string
  title: string
  year: string
  period: string
  role?: string
  tags: string[]
  image: string
  href?: string
}

export const PROJECTS: Project[] = [
  {
    slug: "anjeonham",
    title: "안전함",
    year: "2026",
    period: "2026.08.04 – 08.28",
    role: "기획 100% · 디자인 100%",
    tags: ["SaaS Dashboard", "UI/UX"],
    image: "/work/anjeonham/cover.webp",
  },
  {
    slug: "looply",
    title: "Looply",
    year: "2025",
    period: "2025.10",
    tags: ["English Learning App", "UI/UX"],
    image: "/work/looply/cover.webp",
    href: "https://stream-skink-3db.notion.site/Looply-29abd2a23f1580018451e2e9839aed77",
  },
  {
    slug: "scuderia-ferrari",
    title: "Scuderia Ferrari",
    year: "2025",
    period: "2025.09.01 – 09.18",
    role: "기획 · 디자인 · 퍼블리싱 100%",
    tags: ["Website Renewal", "Responsive"],
    image: "/work/ferrari/cover.webp",
    href: "https://sooooo56.github.io/F1_Ferrari/index.html",
  },
]

export const TIMELINE = [
  { org: "미래커뮤니케이션", period: "2023.06 – 2026.04" },
  { org: "두드림", period: "2026.04 – Present" },
]

export const SKILL_GROUPS = [
  { category: "Design", skills: ["Figma", "Photoshop", "Illustrator"] },
  { category: "AI Tools", skills: ["ChatGPT", "Claude", "Gemini"] },
  { category: "Code", skills: ["HTML", "CSS", "JavaScript"] },
  { category: "Collaboration", skills: ["Notion", "Flow"] },
]
