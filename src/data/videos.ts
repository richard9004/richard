import aiSupportOauthThumbnail from '@/assets/videos/ai-support-oauth.jpg'
import aiSupportSetupThumbnail from '@/assets/videos/ai-support-setup.jpg'
import hostingerDeployThumbnail from '@/assets/videos/hostinger-deploy.jpg'
import reactViteSetupThumbnail from '@/assets/videos/react-vite-setup.jpg'

export type Video = {
  id: string
  title: string
  channel: string
  topic: string
  description: string
  url: string
  thumbnail: string
  thumbnailWidth: number
  thumbnailHeight: number
}

export const channelUrl = 'https://www.youtube.com/channel/UCG7mjvUGhQQUyeS728AtdLA'

export const videos: Video[] = [
  {
    id: 'Q2GIw7q0xFY',
    title: 'Build an AI Customer Support App with Python, FastAPI & Pydantic AI | Part 1: Project Setup',
    channel: 'CodeInMinute',
    topic: 'AI · Python · FastAPI',
    description:
      'Part 1 of a hands-on series: setting up an AI customer support app with Python, FastAPI and Pydantic AI.',
    url: 'https://youtu.be/Q2GIw7q0xFY',
    thumbnail: aiSupportSetupThumbnail,
    thumbnailWidth: 1280,
    thumbnailHeight: 720,
  },
  {
    id: 'Jkw8rwd2aIg',
    title: 'Connect Gmail API to Your AI Customer Support App | OAuth Setup (Part 2)',
    channel: 'CodeInMinute',
    topic: 'Gmail API · OAuth',
    description:
      'Part 2: connecting the support app to Gmail with OAuth so it can work with real inboxes.',
    url: 'https://youtu.be/Jkw8rwd2aIg',
    thumbnail: aiSupportOauthThumbnail,
    thumbnailWidth: 1280,
    thumbnailHeight: 720,
  },
  {
    id: 'QMN93mVHPrc',
    title: 'Part 1: React + TypeScript + Vite Setup with Tailwind CSS v4 & shadcn/ui',
    channel: 'CodeInMinute',
    topic: 'React · TypeScript',
    description:
      'Project setup with React, TypeScript and Vite, styled with Tailwind CSS v4 and shadcn/ui — the same stack this portfolio is built on.',
    url: 'https://youtu.be/QMN93mVHPrc',
    thumbnail: reactViteSetupThumbnail,
    thumbnailWidth: 1280,
    thumbnailHeight: 720,
  },
  {
    id: 'dumMWYLo-XM',
    title: 'Part 4: How to Deploy a Vodafone Clone Web App on Hostinger from GitHub',
    channel: 'CodeInMinute',
    topic: 'Deploy · Hostinger',
    description:
      'Deploying a web app from GitHub to Hostinger — the same Apache hosting setup this portfolio ships on.',
    url: 'https://youtu.be/dumMWYLo-XM',
    thumbnail: hostingerDeployThumbnail,
    thumbnailWidth: 1280,
    thumbnailHeight: 720,
  },
]
