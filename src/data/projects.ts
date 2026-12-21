import apposHero from '@/assets/work/appos-hero.jpg'
import apposLogin from '@/assets/work/appos-login.jpg'
import givingtohelp from '@/assets/work/givingtohelp.jpg'
import guestdesk from '@/assets/work/guestdesk.jpg'
import nhsBreakdown from '@/assets/work/nhs-breakdown.jpg'
import nhsJobs from '@/assets/work/nhs-jobs.jpg'
import nhsPayCalculator from '@/assets/work/nhs-pay-calculator.jpg'
import nhsStats from '@/assets/work/nhs-stats.jpg'
import roadFinder from '@/assets/work/road-finder.jpg'

export type GalleryImage = {
  src: string
  width: number
  height: number
  alt: string
  caption: string
}

export type ProjectHighlight = {
  label: string
  value: string
}

export type ProjectLink = {
  label: string
  href: string
}

export type Project = {
  slug: string
  title: string
  category: string
  period: string
  role: string
  summary: string
  headline: string
  stack: string[]
  overview: string[]
  challenge: string
  contributions: string[]
  highlights: ProjectHighlight[]
  gallery: GalleryImage[]
  links: ProjectLink[]
}

export const projects: Project[] = [
  {
    slug: 'nhs-jobs-and-pay-tools',
    title: 'NHS Jobs & Pay Tools',
    category: 'Data products · SEO',
    period: '2026',
    role: 'Product designer & full-stack developer · Get Make Digital',
    summary:
      'Live NHS vacancy dashboards, a pay calculator and a Nursing & Midwifery job board — built to be found.',
    headline: 'Live NHS vacancy data, pay-band insights and a job board built to rank.',
    stack: ['Laravel', 'PHP', 'MySQL', 'SEO'],
    overview: [
      'A suite of NHS careers tools on getmakedigital.com: a live job-statistics dashboard covering England, Scotland, Wales and Northern Ireland, a pay calculator for bands 1 to 9 with regional tax and pension breakdowns, and a searchable Nursing & Midwifery job board.',
      'Listings refresh twice a day from official NHS Jobs data, turning a moving stream of vacancies into trend charts, pay-band breakdowns and role-specific search that job seekers can actually use.',
    ],
    challenge:
      "NHS job seekers need to know where demand is, how pay actually breaks down after tax and pension, and which roles are open right now. The data arrives incomplete and changes constantly — so the tools have to be fast, clear and discoverable in search.",
    contributions: [
      'Built the NHS Job Statistics dashboard: live, closed and total vacancy trends, pay-band and staff-group shares, working patterns, contract types and location breakdowns over rolling 28-day windows.',
      'Built a shareable NHS Pay Calculator with pay band, experience step and weekly-hours inputs, plus annual, monthly and weekly views of gross income, net pay, tax, pension and effective tax rate.',
      'Built the Nursing & Midwifery job board with pay-band, contract and working-pattern filters, freshness labels and rich job cards.',
      'Engineered the pages for search and AI-assisted discovery — 16.4K Google impressions and 402 clicks in three months, plus 27 sessions from AI assistants in the last 28 days.',
    ],
    highlights: [
      { label: 'Live snapshot', value: '11,395 live vacancies · 20,684 roles tracked in 28 days' },
      { label: 'Toolkit', value: 'Stats dashboard, pay calculator and job board' },
      { label: 'Coverage', value: 'England, Scotland, Wales & Northern Ireland' },
    ],
    gallery: [
      {
        src: nhsStats,
        width: 1600,
        height: 816,
        alt: "NHS Job Statistics dashboard showing the headline 'NHS Job Statistics & Live Recruitment Trends', a 28-day vacancy trend chart and pay-band and staff-group breakdowns.",
        caption:
          'NHS Job Statistics — live, closed and total vacancies tracked over rolling 28-day windows.',
      },
      {
        src: nhsPayCalculator,
        width: 1600,
        height: 753,
        alt: "NHS Pay Calculator showing Band 5 selected, a 37.5 hour week and results for gross income £32,073, net pay £24,482.51, tax paid £4,928.43 and pension £2,662.06.",
        caption:
          'NHS Pay Calculator — band, experience step and hours inputs with annual, monthly and weekly breakdowns.',
      },
      {
        src: nhsJobs,
        width: 1600,
        height: 828,
        alt: "Nursing & Midwifery NHS Jobs listing page with filters for pay band, contract type and working pattern, and job cards showing role, employer, location, pay rate and tags.",
        caption:
          'Nursing & Midwifery job board — filters for pay band, contract type, working pattern, date and sort order.',
      },
      {
        src: nhsBreakdown,
        width: 1600,
        height: 808,
        alt: 'Dashboard cards breaking NHS vacancies down by working patterns, contract types and locations using donut charts and horizontal bars.',
        caption:
          'Breakdown views — working patterns, contract types and locations, each with their share of vacancies.',
      },
    ],
    links: [{ label: 'getmakedigital.com', href: 'https://www.getmakedigital.com' }],
  },
  {
    slug: 'givingtohelp',
    title: 'GivingToHelp',
    category: 'Community fundraising · Platform migration',
    period: '2024 – 2025',
    role: 'Full Stack Developer · App Tech Consultants',
    summary:
      'Fundraising made simple for Kiwi causes — migrated to Angular 18 and Spring Boot 3 on AWS.',
    headline: "Leading a platform migration for New Zealand's community giving platform.",
    stack: ['Angular 18', 'Spring Boot 3', 'PostgreSQL', 'Docker', 'AWS'],
    overview: [
      'GivingToHelp is a New Zealand community giving platform that handles online donations and event ticketing for registered charities, schools and communities.',
      'Working with App Tech Consultants, I led the migration of the platform to Angular 18 and Spring Boot 3 and deployed it on AWS — improving scalability, security and availability.',
    ],
    challenge:
      'The platform needed a modern, scalable foundation it could grow on without disrupting the charities and events that rely on it every day.',
    contributions: [
      'Led the migration of the GivingToHelp front end to Angular 18 and the backend to Spring Boot 3.',
      'Deployed on AWS (EC2, S3) with PostgreSQL and Docker for improved scalability, security and availability.',
      'Built and maintained supporting full-stack applications and REST APIs with Laravel, React, Vue.js and Next.js, backed by MySQL and MongoDB.',
      'Built and deployed the MonitorWithMe remote monitoring application on AWS EC2 alongside custom WordPress and WooCommerce plugins.',
    ],
    highlights: [
      { label: 'Migration', value: 'Angular 18 + Spring Boot 3' },
      { label: 'Infrastructure', value: 'AWS EC2 & S3 · Docker · PostgreSQL' },
      { label: 'Outcome', value: 'Improved scalability, security & availability' },
    ],
    gallery: [
      {
        src: givingtohelp,
        width: 1600,
        height: 724,
        alt: "GivingToHelp homepage hero reading 'Fundraising made simple for Kiwi causes' with Register now and Browse events buttons and a Giving To Cause carousel card.",
        caption:
          'GivingToHelp homepage — online donations and event ticketing for registered New Zealand charities, schools and communities.',
      },
    ],
    links: [],
  },
  {
    slug: 'theguestdesk-billing',
    title: 'TheGuestDesk Billing',
    category: 'Hospitality SaaS · Billing',
    period: 'Recent build',
    role: 'Full Stack Developer',
    summary:
      'A hotel invoicing workspace that takes front-desk billing from customer details to finished invoice.',
    headline: 'Hotel invoicing without the front-desk paperwork.',
    stack: ['Laravel 12', 'PHP', 'MySQL'],
    overview: [
      "TheGuestDesk Billing is a hotel billing workspace for creating invoices. Front-desk staff capture customer and stay details, attach chargeable extras, select rooms and produce the invoice — with reports, inventory, templates and settings in the same admin.",
      "It turns a scattered front-desk process into one guided 'Create Invoice' flow, with extras and room charges collected in a single pass.",
    ],
    challenge:
      'Hotel teams juggle stay details, extras and invoices across separate tools. The goal was one guided flow that covers the whole booking — customer, stay dates, extras and rooms — while keeping reporting and templates close at hand.',
    contributions: [
      'Built the invoice-creation flow with customer details, optional email, phone and address, company bookings and check-in/check-out ranges.',
      'Designed an extras picker — airport taxi, rent car, bike rent, breakfast, water, extra bed, laundry, late checkout and custom items — that adds charges to the invoice.',
      'Implemented room selection, reports, inventory, templates and settings on Laravel 12 and MySQL.',
    ],
    highlights: [
      { label: 'Stack', value: 'Laravel 12 · PHP · MySQL' },
      { label: 'Workflow', value: 'Customer → Extras → Rooms → Invoice' },
      { label: 'Live product', value: 'billing.theguestdesk.com' },
    ],
    gallery: [
      {
        src: guestdesk,
        width: 1600,
        height: 732,
        alt: "TheGuestDesk Billing admin showing the Create New Invoice page with Customer Details, Check In & Check Out fields, Available Rooms and an Extras panel with options such as Airport Taxi, Rent Car, Breakfast and Late Checkout.",
        caption:
          'Create New Invoice — customer details, stay dates, room selection and an extras picker in one workspace.',
      },
    ],
    links: [{ label: 'billing.theguestdesk.com', href: 'https://billing.theguestdesk.com' }],
  },
  {
    slug: 'appos',
    title: 'APPOS',
    category: 'Point of Sale · Fintech',
    period: '2016 – 2020',
    role: 'Software Developer · Quagnitia Systems',
    summary:
      'A feature-rich point-of-sale terminal and merchant portal for retailers — Point of Sale for Everyone.',
    headline: 'Point of Sale for Everyone — a touch-first POS and merchant portal.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Angular 2', 'PayMeMate'],
    overview: [
      'APPOS is a point-of-sale platform built around a touch-friendly product grid, split and discount tender options, tips and card or cash checkout — paired with a merchant portal for account access.',
      'I worked on APPOS as a software developer at Quagnitia Systems, as part of a product suite that also included TicketSuite.',
    ],
    challenge:
      'Retailers need checkout that stays fast during a rush and software that is simple to roll out across merchants — with payments and merchant account access handled in one system.',
    contributions: [
      'Developed full-stack application features with Laravel, PHP, MySQL and Angular 2 as part of the APPOS product team.',
      'Integrated the PayMeMate payment gateway and built custom WooCommerce and PrestaShop payment plugins.',
      'Implemented REST APIs, authentication flows and automated PDF generation.',
      'Optimised MySQL security and performance for transaction-heavy retail workloads.',
    ],
    highlights: [
      { label: 'Checkout', value: 'Product grid · split tender · discounts · tips' },
      { label: 'Merchant portal', value: 'Dedicated merchant login & account access' },
      { label: 'Payments', value: 'PayMeMate gateway integration' },
    ],
    gallery: [
      {
        src: apposHero,
        width: 1600,
        height: 727,
        alt: "APPOS homepage hero showing the headline 'Point Of Sale for Everyone', a navigation bar with Features, Get Appos, Contact and Merchant Portal links, and a POS terminal on a supermarket checkout.",
        caption: "APPOS homepage — 'Point Of Sale for Everyone'.",
      },
      {
        src: apposLogin,
        width: 1600,
        height: 723,
        alt: 'APPOS Merchant Login screen with email, password and company ID fields inside a dark panel on a lime-green background.',
        caption: 'Merchant Login — dedicated portal access for retail merchants.',
      },
    ],
    links: [],
  },
  {
    slug: 'uk-road-name-finder',
    title: 'UK Road Name Finder',
    category: 'Search tool · Maps',
    period: 'Get Make Digital',
    role: 'Full Stack Developer · Get Make Digital',
    summary:
      'Instant road-name search across the UK, plotted on an interactive map with county boundaries.',
    headline: 'Type a road name, get every UK match on the map.',
    stack: ['Laravel', 'PHP', 'Google Maps API'],
    overview: [
      "UK Road Name Finder turns a road name into precise UK matches. Searching 'Greenford' returns Greenford Drive in Telford and Wrekin, Greenford Crescent in Milton Keynes, Greenford Lane in Dorset and Greenford Walk in Middlesbrough — each with its postcode area and local authority.",
      "Results sit above an interactive map with county and boundary overlays, so it's immediately clear where each road is rather than just what it's called.",
    ],
    challenge:
      "Road names repeat all over the UK. The tool had to resolve an ambiguous name into useful, disambiguated results — fast — and then show geographic context that a plain list can't provide.",
    contributions: [
      'Built instant type-ahead search returning named-road matches with postcode area and local authority labels.',
      'Integrated an interactive map with boundary overlays for counties and regions.',
      'Kept the interface to a single search field, clear result rows and a map answer.',
    ],
    highlights: [
      { label: 'Search', value: 'Type-ahead across named UK roads' },
      { label: 'Disambiguation', value: 'Postcode area + local authority per match' },
      { label: 'Map', value: 'County & boundary overlays' },
    ],
    gallery: [
      {
        src: roadFinder,
        width: 1600,
        height: 662,
        alt: "UK Road Name Finder showing suggestions for 'Greenford' — Greenford Drive in Telford and Wrekin, Greenford Crescent in Milton Keynes, Greenford Lane in Dorset and Greenford Walk in Middlesbrough — above a map of south-east England with coloured county boundaries.",
        caption: "Search results for 'Greenford' plotted over a boundary map of the UK.",
      },
    ],
    links: [],
  },
]

export function getProjectBySlug(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
