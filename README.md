# Innovix Studio — Website

Jammu's First Psychology Creative Agency website built with Next.js 15.

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment
```bash
cp .env.local.example .env.local
```
Edit `.env.local` and add your Groq API key:
```
NEXT_PUBLIC_GROQ_API_KEY=gsk_your_key_here
```
Get a free key at: https://console.groq.com

### 3. Run development server
```bash
npm run dev
```
Open http://localhost:3000

### 4. Build for production
```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push to GitHub
2. Import repo at vercel.com
3. Add environment variable: `NEXT_PUBLIC_GROQ_API_KEY`
4. Deploy

## Tech Stack
- Next.js 15 (App Router)
- React 19
- Tailwind CSS
- Groq AI (Llama 3.3 70B) for chatbot

## Project Structure
```
app/
  about/
    page.js          — Server component (SEO metadata)
    AboutClient.jsx  — Client component (animations)
  services/
    page.js
    ServicesClient.jsx
  api/chat/route.js  — Groq API route
  layout.js          — Root layout + SEO
  globals.css        — Design tokens + global styles
components/
  sections/          — Homepage sections
  Chatbot.jsx        — AI chatbot
  Cursor.jsx         — Custom cursor
  Navbar.jsx
  Footer.jsx
```
