// data/projects.ts
import type { Project } from "@/types/project"

export const projects: Project[] = [
  {
    id: 1,
    title: "KavLabs",
    description:
      "An open-source security research notes platform built with Next.js, React, and MDX — tagging, syntax highlighting, and a clean reading experience for cybersecurity content.",
    descriptionFa:
      "یک پلتفرم متن‌باز برای یادداشت‌های تحقیقات امنیتی، ساخته‌شده با Next.js، React و MDX — با تگ‌گذاری، هایلایت سینتکس و تجربه‌ی خواندن تمیز برای محتوای امنیت سایبری.",
    image: "/thumbnails/kavlabs.png",
    tags: ["nextdotjs", "react", "mdx", "typescript", "tailwindcss"],
    type: "webapp",
    demoUrl: "https://kavlabs.parhamforati.com",
    githubUrl: "https://github.com/parhamf6/kavlabs",
    slug: "kavlabs",
    color: "rgba(168, 85, 247, 0.5)",
    status: true,
  },
  {
    id: 2,
    title: "PortfoBlog",
    description: "A modern portfolio and blog platform built with Next.js, TypeScript, and Tailwind CSS.",
    descriptionFa:
      "یک پلتفرم مدرن رزومه و بلاگ، ساخته‌شده با Next.js، TypeScript و Tailwind CSS.",
    image: "/thumbnails/portfoblog.png",
    tags: ["nextdotjs", "typescript", "tailwindcss"],
    type: "webapp",
    demoUrl: "https://portfoblog-front-private.vercel.app/",
    githubUrl: "https://github.com/parhamf6/portfoblog",
    slug: "portfoblog",
    color: "rgba(59, 130, 246, 0.5)",
    status: true,
  },
  {
    id: 3,
    title: "Security Playbook",
    description:
      "A structured Obsidian knowledge base for web application security and bug bounty hunting — organized by domain (Web / API / LLM) with atomic linked notes.",
    descriptionFa:
      "یک پایگاه دانش ساختارمند در Obsidian برای امنیت وب اپلیکیشن و شکار باگ — سازمان‌دهی‌شده بر اساس دامنه (وب / API / LLM) با یادداشت‌های اتمیک و لینک‌شده.",
    image: "/thumbnails/sec-playbook.png",
    tags: ["security", "obsidian", "bug-bounty", "web", "api", "llm"],
    type: "playbook",
    demoUrl: "https://sec-playbook.parhamforati.com",
    githubUrl: "https://github.com/parhamf6/sec-playbook",
    slug: "sec-playbook",
    color: "rgba(34, 197, 94, 0.5)",
    status: true,
  },
  {
    id: 4,
    title: "Tempo",
    description:
      "A modern, minimal time tracker for Obsidian — timestamp-based in-note tracking plus a companion stats block with aggregation, charts, and a public JS API.",
    descriptionFa:
      "یک ردیاب زمان مدرن و مینیمال برای Obsidian — ثبت زمان درون یادداشت با مهر زمانی، به‌همراه یک بلوک آمار با تجمیع، نمودار و یک API عمومی جاوااسکریپت.",
    image: "/thumbnails/tempo.png",
    tags: ["obsidian", "typescript", "plugin", "time-tracking"],
    type: "plugin",
    githubUrl: "https://github.com/parhamf6/tempo",
    slug: "tempo",
    color: "rgba(14, 165, 233, 0.5)",
    status: true,
  },
  {
    id: 5,
    title: "Excalidraw State Machine",
    description:
      "A keyframe-style animation engine for Excalidraw inside Obsidian — smooth interpolation of position, size, rotation, and color via link-triggered states.",
    descriptionFa:
      "یک موتور انیمیشن به سبک کی‌فریم برای Excalidraw داخل Obsidian — درون‌یابی نرم موقعیت، اندازه، چرخش و رنگ از طریق حالت‌هایی که با لینک فعال می‌شوند.",
    image: "/thumbnails/excalidraw-state-machine.png",
    tags: ["excalidraw", "obsidian", "javascript", "animation"],
    type: "other",
    githubUrl: "https://github.com/parhamf6/excalidraw-state-machine",
    slug: "excalidraw-state-machine",
    color: "rgba(249, 115, 22, 0.5)",
    status: true,
  },
  {
    id: 6,
    title: "Python Exercises",
    description:
      "A curated collection of Python exercises and solutions — LeetCode, Project Euler, Quera, and small learning projects with Tkinter GUI tools.",
    descriptionFa:
      "یک مجموعه گزیده از تمرین‌ها و راه‌حل‌های پایتون — LeetCode، پروژه اوریلر، Quera و پروژه‌های کوچک آموزشی همراه با ابزارهای گرافیکی Tkinter.",
    image: "/thumbnails/python-exercises.png",
    tags: ["python", "tkinter", "leetcode", "project-euler"],
    type: "playbook",
    githubUrl: "https://github.com/parhamf6/python-exercises",
    slug: "python-exercises",
    color: "rgba(55, 118, 171, 0.5)",
    status: true,
  },
  {
    id: 7,
    title: "University Course Scheduler",
    description:
      "A client-side-only React + TypeScript single-page app for planning semester schedules — CSV import, drag-and-drop weekly calendar, conflict detection, and plan comparison. Fully Persian and RTL.",
    descriptionFa:
      "یک اپلیکیشن تک‌صفحه‌ای React + TypeScript کاملاً سمت کلاینت برای برنامه‌ریزی درس‌های ترم — ورود CSV، تقویم هفتگی کشیدن و رها کردن، تشخیص تداخل و مقایسه برنامه‌ها. کاملاً فارسی و راست‌به‌چپ.",
    image: "/thumbnails/university-course-scheduler.png",
    tags: ["react", "typescript", "tailwindcss", "zustand", "vite"],
    type: "webapp",
    githubUrl: "https://github.com/parhamf6/university-course-scheduler",
    slug: "university-course-scheduler",
    color: "rgba(99, 102, 241, 0.5)",
    status: true,
  },
  {
    id: 8,
    title: "GitFather",
    description:
      "An automation tool for GitHub that manages repositories, issues, and pull requests efficiently.",
    descriptionFa:
      "یک ابزار اتوماسیون برای GitHub که مخازن، مسائل و pull request ها را به‌شکل کارآمد مدیریت می‌کند.",
    image: "/thumbnails/gitfather.png",
    tags: ["python", "github", "git"],
    type: "other",
    githubUrl: "https://github.com/parhamf6/gitfather",
    slug: "gitfather",
    color: "rgba(52, 211, 153, 0.5)",
    status: false,
  },
  {
    id: 9,
    title: "DevHub",
    description:
      "A developer community platform featuring articles, tutorials, and collaborative coding spaces.",
    descriptionFa:
      "یک پلتفرم انجمن توسعه‌دهندگان با مقاله‌ها، آموزش‌ها و فضاهای کدنویسی گروهی.",
    image: "/thumbnails/devhub.png",
    tags: ["react", "nodedotjs", "postgresql"],
    type: "webapp",
    githubUrl: "https://github.com/parhamf6/devhub",
    slug: "devhub",
    color: "rgba(236, 72, 153, 0.5)",
    status: false,
  },
  
]

/** Picks the description for the active locale, falling back to English. */
export function getProjectDescription(project: Project, locale: string): string {
  return locale === 'fa' ? (project.descriptionFa ?? project.description) : project.description
}
