import { useEffect, useState } from 'react'
import api from '../api/client.js'
import SectionReveal from '../components/SectionReveal.jsx'

// Fallback Static Data (Agar API fail ho ya prerender ho toh yeh content dikhega)
const FALLBACK_SECTIONS = {
  power_bi: [
    {
      tag: "Power BI",
      title: "Power BI Sales & Supplier Performance Dashboard",
      description: "Full breakdown of a Power BI report analyzing sales, supplier trends, item performance, and time-based insights.",
      link: "https://github.com/affaf12"
    },
    {
      tag: "Power BI",
      title: "Maven Toys Power BI Dashboard",
      description: "Interactive Power BI dashboard analyzing sales performance for Maven Toys with data modeling, DAX measures, KPIs, and monthly trend insights.",
      link: "https://github.com/affaf12"
    },
    {
      tag: "Power BI",
      title: "Coffee Shop Sales Dashboard",
      description: "Interactive Power BI Dashboard analyzing Coffee Shop Sales — uncovering trends, top products, and revenue insights.",
      link: "https://github.com/affaf12"
    },
    {
      tag: "Power BI",
      title: "Chocolate Company HR Data Analytics",
      description: "HR Data Analytics Dashboard built in Power BI exploring job roles, salaries, growth, and workforce insights.",
      link: "https://github.com/affaf12"
    },
    {
      tag: "Power BI",
      title: "Financial Sales Profitability Dashboard",
      description: "Interactive Power BI dashboard with KPIs on sales, profit margins, discounts, and financial trends for data-driven business insights.",
      link: "https://github.com/affaf12"
    },
    {
      tag: "Power BI",
      title: "Telco Customer Churn Analysis",
      description: "Interactive Power BI dashboard analyzing customer churn drivers in telecom, with KPIs on churn rate, revenue loss, and retention insights.",
      link: "https://github.com/affaf12"
    },
    {
      tag: "Power BI",
      title: "Website Traffic Analytics Dashboard",
      description: "Interactive Power BI dashboard for analyzing website traffic, user engagement, and conversion trends.",
      link: "https://github.com/affaf12"
    },
    {
      tag: "Power BI",
      title: "Employee Promotion Analytics",
      description: "Employee Promotion Analytics Dashboard built in Power BI to explore key factors influencing promotions.",
      link: "https://github.com/affaf12"
    }
  ],
  ai: [
    {
      tag: "Python",
      title: "Fiverr SEO Analyzer",
      description: "Analyze your Fiverr gigs and get a 0–100 SEO optimization score based on title quality, description strength, tags, FAQs, and seller stats — built with Streamlit.",
      link: "https://github.com/affaf12"
    },
    {
      tag: "Python",
      title: "NextGen Lead Generator",
      description: "AI-powered Google Maps lead generation & website quality analyzer by NextGen Analytics.",
      link: "https://github.com/affaf12"
    },
    {
      tag: "Python",
      title: "NextGen Analytics Social Media Tool",
      description: "AI-assisted social media publishing & CRM tool — schedule and publish posts across Facebook, Instagram, Threads, LinkedIn, Blogger, Medium & Substack, with lead tracking. FastAPI + React.",
      link: "https://github.com/affaf12"
    },
    {
      tag: "Python",
      title: "AI Agent System",
      description: "Production-ready AI agent system with RAG, multi-agent architecture, and domain intelligence (Power BI, analytics, automation).",
      link: "https://github.com/affaf12"
    },
    {
      tag: "Python",
      title: "Free SEO Tool",
      description: "A free all-in-one SEO analysis tool built with Python and Streamlit. Analyze On-Page, Technical, and Off-Page SEO performance, including meta tags, backlinks, keyword density, and mobile readiness.",
      link: "https://github.com/affaf12"
    }
  ],
  other: [
    {
      tag: "JavaScript",
      title: "WhatsApp Number Checker",
      description: "Free WhatsApp number checker tool — bulk check which numbers are active on WhatsApp.",
      link: "https://github.com/affaf12"
    },
    {
      tag: "Python",
      title: "Logistics SaaS MVP",
      description: "A free Logistics SaaS MVP for shipment and fleet management.",
      link: "https://github.com/affaf12"
    },
    {
      tag: "Python",
      title: "ATS Resume Scorer",
      description: "Streamlit app that calculates ATS resume match score against job descriptions using keyword extraction and cosine similarity.",
      link: "https://github.com/affaf12"
    }
  ]
}

function ProjectCard({ p }){
  return (
    <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col">
      <div className="text-xs text-indigo-400 mb-2">{p.tag}</div>
      <h3 className="font-bold text-lg mb-2">{p.title}</h3>
      <p className="text-slate-400 text-sm mb-4 flex-1">{p.description}</p>
      <a
        href={p.link}
        target="_blank"
        rel="noreferrer"
        className="inline-block text-center px-4 py-2 bg-slate-800 hover:bg-indigo-600 border border-slate-700 hover:border-indigo-600 rounded-lg text-sm font-semibold transition-colors"
      >
        View Project →
      </a>
    </div>
  )
}

function Section({ title, subtitle, items }){
  if(!items || items.length===0) return null
  return (
    <SectionReveal className="mb-16">
      <h2 className="text-2xl font-bold mb-1">{title}</h2>
      <p className="text-slate-500 text-sm mb-6">{subtitle}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((p, idx) => <ProjectCard key={`${p.link}-${idx}`} p={p} />)}
      </div>
    </SectionReveal>
  )
}

export default function Portfolio(){
  const [sections, setSections] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/v1/portfolio/')
      .then(r => {
        // Agar API se data aaya aur khali nahi hai toh use karein
        if (r.data && (r.data.power_bi?.length || r.data.ai?.length)) {
          setSections(r.data)
        } else {
          setSections(FALLBACK_SECTIONS)
        }
      })
      .catch(() => {
        // API fail hone par static fallback data dikhayein taake 404/error na aaye
        setSections(FALLBACK_SECTIONS)
      })
  }, [])

  const loading = sections === null && !error
  const activeSections = sections || FALLBACK_SECTIONS
  const totalCount = activeSections
    ? ((activeSections.power_bi?.length || 0) + (activeSections.ai?.length || 0) + (activeSections.other?.length || 0))
    : 0

  return (
    <div className="text-white">
      <div className="max-w-6xl mx-auto px-10 py-16">
        <SectionReveal>
        <div className="inline-flex px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs mb-6">Portfolio</div>
        <h1 className="text-4xl font-black mb-4">Projects We've <span className="text-indigo-400">Shipped</span></h1>
        <p className="text-slate-400 text-lg max-w-2xl mb-4">Real dashboards and systems, built and delivered - not mockups.</p>
        <a href="https://github.com/affaf12" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 text-sm mb-12">
          github.com/affaf12 →
        </a>
        </SectionReveal>

        {loading && <p className="text-slate-500">Loading projects…</p>}
        {error && <p className="text-red-400">{error}</p>}

        {activeSections && totalCount===0 && (
          <p className="text-slate-500">Projects jald hi yahan nazar aayenge.</p>
        )}

        {activeSections && (
          <>
            <Section title="Power BI Projects" subtitle="Dashboards and data analytics work" items={activeSections.power_bi} />
            <Section title="AI Projects" subtitle="AI-driven tools, chatbots, and automation" items={activeSections.ai} />
            <Section title="Other Projects" subtitle="Everything else we've built" items={activeSections.other} />
          </>
        )}

        <div className="mt-4 p-8 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 text-center">
          <h3 className="font-bold text-xl mb-2">Have a problem like these?</h3>
          <p className="text-slate-400 text-sm mb-6">Tell us about it and we'll get back to you within hours.</p>
          <a href="/portal" className="inline-block px-8 py-3 bg-indigo-600 rounded-xl font-bold">Submit Your Problem →</a>
        </div>
      </div>
    </div>
  )
}
