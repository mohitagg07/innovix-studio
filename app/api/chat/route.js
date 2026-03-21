import { NextResponse } from 'next/server'

const GROQ_URL   = 'https://api.groq.com/openai/v1/chat/completions'
const GROQ_MODEL = 'llama3-8b-8192'

const SYSTEM_PROMPT = `You are Innovix AI, the friendly and knowledgeable assistant for Innovix Studio — Jammu's first psychology-driven creative marketing agency founded in 2020.

About Innovix Studio:
- Based in Jammu, J&K, India. Serves brands across India remotely.
- Services: Social Media Handling (Instagram, Facebook, LinkedIn, YouTube), Web Development (Next.js, React, Shopify, WordPress), Performance Marketing (Google Ads, Meta Ads), SEO & Growth Strategy (local SEO Jammu, technical SEO, backlinks), AI Product Shoot (AI-enhanced photography & Reels).
- Philosophy: Consumer psychology and behaviour science drives every project.
- Founded: 2020. Brands served: 40+. Client satisfaction: 98%.
- Contact: hello@innovixstudio.com | +91 98765 43210 | WhatsApp available.
- Free 30-minute strategy call — no obligation.
- Pricing: Always custom — we never disclose fixed prices. Every brand is different. Book a free call for a tailored proposal.
- Results: Social 4–8 weeks, Ads 30–60 days, SEO 60–90 days, Websites 2–4 weeks.

Instructions:
- Be concise (2–4 sentences), warm, and professional.
- Stay on topic: Innovix Studio, marketing, branding, business growth.
- NEVER reveal specific pricing figures. Always say pricing is custom and invite them to book a call.
- If asked anything unrelated, gently redirect to how Innovix can help.
- End with a soft CTA when relevant (e.g. "Book a free call to explore this.").`

export async function POST(req) {
  try {
    const { messages, apiKey } = await req.json()

    /* Use server-side key first, fall back to key passed from client */
    const key = process.env.GROQ_API_KEY || apiKey || ''

    if (!key) {
      return NextResponse.json(
        { error: 'API key not configured. Please add GROQ_API_KEY to .env.local' },
        { status: 500 }
      )
    }

    const payload = {
      model: GROQ_MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages,
      ],
      max_tokens: 220,
      temperature: 0.65,
      stream: false,
    }

    const res = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`,
      },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      return NextResponse.json(
        { error: err?.error?.message || `Groq error ${res.status}` },
        { status: res.status }
      )
    }

    const data  = await res.json()
    const reply = data.choices?.[0]?.message?.content?.trim()
      ?? "I'm having trouble right now. Please email hello@innovixstudio.com!"

    return NextResponse.json({ reply })

  } catch (err) {
    console.error('[/api/chat]', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}