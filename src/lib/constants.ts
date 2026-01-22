/**
 * Application-wide constants
 */

export const SITE_CONFIG = {
  name: "Mr Shady",
  description: "Master programming with premium courses from industry experts",
  url: "https://mrshady.dev",
  ogImage: "https://mrshady.dev/og.jpg",
  author: "Adesh Srivastava",
  links: {
    github: "https://github.com/adeshsrivastava-ofc",
    twitter: "https://twitter.com/mrshady",
  },
} as const;

export const NAV_ITEMS = [
  { label: "Courses", href: "/courses" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const DASHBOARD_NAV_ITEMS = [
  { label: "Dashboard", href: "/app/dashboard", icon: "LayoutDashboard" },
  { label: "My Courses", href: "/app/courses", icon: "BookOpen" },
  { label: "Library", href: "/app/library", icon: "FolderOpen" },
  { label: "Progress", href: "/app/progress", icon: "TrendingUp" },
  { label: "Billing", href: "/app/billing", icon: "CreditCard" },
  { label: "Profile", href: "/app/profile", icon: "User" },
  { label: "Notifications", href: "/app/notifications", icon: "Bell" },
] as const;

export const ADMIN_NAV_ITEMS = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "LayoutDashboard" },
  { label: "Courses", href: "/admin/courses", icon: "BookOpen" },
  { label: "Media", href: "/admin/media", icon: "Image" },
  { label: "Users", href: "/admin/users", icon: "Users" },
  { label: "Payments", href: "/admin/payments", icon: "DollarSign" },
  { label: "Settings", href: "/admin/settings", icon: "Settings" },
] as const;

export const COURSE_LEVELS = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
] as const;

export const COURSE_CATEGORIES = [
  { value: "web-development", label: "Web Development" },
  { value: "backend", label: "Backend Development" },
  { value: "devops", label: "DevOps & Cloud" },
  { value: "mobile", label: "Mobile Development" },
  { value: "databases", label: "Databases" },
  { value: "programming", label: "Programming Languages" },
  { value: "testing", label: "Testing & QA" },
  { value: "architecture", label: "Software Architecture" },
] as const;

export const PRICING_PLANS = [
  {
    id: "monthly",
    name: "Monthly",
    description: "Perfect for trying out the platform",
    price: 29,
    interval: "month",
    features: [
      "Access to all courses",
      "Download resources",
      "Certificate of completion",
      "Community access",
    ],
  },
  {
    id: "annual",
    name: "Annual",
    description: "Best value for committed learners",
    price: 199,
    interval: "year",
    featured: true,
    features: [
      "Everything in Monthly",
      "Save 43% compared to monthly",
      "Priority support",
      "Early access to new courses",
      "Exclusive workshops",
    ],
  },
  {
    id: "lifetime",
    name: "Lifetime",
    description: "One-time payment, forever access",
    price: 499,
    interval: "once",
    features: [
      "Everything in Annual",
      "Lifetime access to all courses",
      "All future courses included",
      "1-on-1 mentorship session",
      "Private Discord access",
    ],
  },
] as const;

export const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com/adeshsrivastava-ofc", icon: "Github" },
  { name: "Twitter", href: "https://twitter.com/mrshady", icon: "Twitter" },
  { name: "LinkedIn", href: "https://linkedin.com/in/mrshady", icon: "Linkedin" },
  { name: "YouTube", href: "https://youtube.com/@mrshady", icon: "Youtube" },
] as const;

export const FOOTER_LINKS = {
  platform: [
    { label: "Courses", href: "/courses" },
    { label: "Pricing", href: "/pricing" },
    { label: "Roadmaps", href: "/roadmaps" },
    { label: "Blog", href: "/blog" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/careers" },
    { label: "Press Kit", href: "/press" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
  ],
} as const;

export const API_ENDPOINTS = {
  courses: "/api/courses",
  course: (id: string) => `/api/courses/${id}`,
  user: "/api/user",
  auth: "/api/auth",
  payments: "/api/payments",
} as const;

export const QUERY_KEYS = {
  courses: ["courses"],
  course: (id: string) => ["courses", id],
  user: ["user"],
  enrollments: ["enrollments"],
  progress: ["progress"],
} as const;
