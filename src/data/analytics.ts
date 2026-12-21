import acquisition from '@/assets/analytics/acquisition.jpg'
import audience from '@/assets/analytics/audience.jpg'
import bing from '@/assets/analytics/bing.jpg'
import searchConsole from '@/assets/analytics/search-console.jpg'
import type { GalleryImage } from './projects'

export type Metric = {
  label: string
  value: string
  hint?: string
}

export type BarDatum = {
  label: string
  value: number
}

export type ReportSource = {
  name: string
  period: string
  metrics: Metric[]
}

export type AnalyticsReport = GalleryImage & {
  tag: string
  title: string
}

export const analytics = {
  capturedOn: '21 December 2026',
  intro:
    "I don't just ship pages; I measure them. Here's how getmakedigital.com performs across Google Search Console, Bing Webmaster Tools and Google Analytics 4 for the periods shown.",
  searchConsole: {
    name: 'Google Search Console',
    period: 'Last 3 months',
    metrics: [
      { label: 'Total clicks', value: '402' },
      { label: 'Total impressions', value: '16.4K' },
      { label: 'Average CTR', value: '2.4%' },
      { label: 'Average position', value: '13.8' },
    ],
  } satisfies ReportSource,
  bing: {
    name: 'Bing Webmaster Tools',
    period: 'Last 3 months',
    metrics: [
      { label: 'Total clicks', value: '162' },
      { label: 'Total impressions', value: '7.8K' },
      { label: 'Average CTR', value: '2.07%' },
    ],
  } satisfies ReportSource,
  ga4: {
    name: 'Google Analytics 4',
    period: 'Last 28 days · 23 Nov – 20 Dec 2026',
    totalSessions: 1030,
    sessionsByChannel: [
      { label: 'Direct', value: 482 },
      { label: 'Organic Search', value: 435 },
      { label: 'Organic Video', value: 75 },
      { label: 'AI Assistant', value: 27 },
      { label: 'Unassigned', value: 6 },
      { label: 'Referral', value: 3 },
      { label: 'Organic Social', value: 2 },
    ] satisfies BarDatum[],
    activeUsersByCountry: [
      { label: 'United Kingdom', value: 346 },
      { label: 'United States', value: 238 },
      { label: 'China', value: 26 },
      { label: 'Brazil', value: 25 },
      { label: 'Germany', value: 17 },
      { label: 'India', value: 17 },
      { label: 'Singapore', value: 15 },
    ] satisfies BarDatum[],
    newUsersBySource: [
      { label: 'Direct', value: 429 },
      { label: 'Google', value: 223 },
      { label: 'Bing', value: 58 },
      { label: 'youtube.com', value: 34 },
      { label: 'chatgpt.com', value: 24 },
      { label: 'ecosia.org', value: 6 },
      { label: 'duckduckgo', value: 4 },
    ] satisfies BarDatum[],
    aiSessions: 27,
    aiNewUsers: 24,
    aiSource: 'chatgpt.com',
    organicShare: 52,
  },
  reports: [
    {
      src: searchConsole,
      width: 1600,
      height: 715,
      tag: 'Google Search Console',
      title: 'Performance · last 3 months',
      alt: 'Google Search Console performance report for getmakedigital.com showing 402 total clicks, 16.4K total impressions, 2.4% average CTR and 13.8 average position over three months.',
      caption: 'Google Search Console — 402 clicks and 16.4K impressions over three months.',
    },
    {
      src: bing,
      width: 1600,
      height: 718,
      tag: 'Bing Webmaster Tools',
      title: 'Search performance · last 3 months',
      alt: 'Bing Webmaster Tools search performance report showing 162 total clicks, 7.8K total impressions and a 2.07% average CTR over three months.',
      caption: 'Bing Webmaster Tools — 162 clicks, 7.8K impressions and 2.07% CTR.',
    },
    {
      src: acquisition,
      width: 1600,
      height: 718,
      tag: 'Google Analytics 4',
      title: 'Acquisition overview · last 28 days',
      alt: 'Google Analytics 4 acquisition overview showing new users by first source (direct 429, google 223, bing 58, youtube.com 34, chatgpt.com 24) and sessions by primary channel group (direct 482, organic search 435, organic video 75, AI assistant 27).',
      caption: 'GA4 acquisition — direct, organic search, organic video and AI assistants lead.',
    },
    {
      src: audience,
      width: 1600,
      height: 731,
      tag: 'Google Analytics 4',
      title: 'User attributes · last 28 days',
      alt: 'Google Analytics 4 user attributes overview showing active users by country: United Kingdom 346, United States 238, China 26, Brazil 25, Germany 17, India 17 and Singapore 15.',
      caption: 'GA4 audience — active users by country, led by the UK and US.',
    },
  ] satisfies AnalyticsReport[],
}
