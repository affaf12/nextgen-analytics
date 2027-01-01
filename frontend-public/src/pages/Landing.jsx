import { lazy, Suspense } from 'react'
import TechMarquee from '../components/TechMarquee.jsx'
import SectionReveal from '../components/SectionReveal.jsx'
import FAQAccordion from '../components/FAQAccordion.jsx'
const Hero3D = lazy(() => import('../components/Hero3D.jsx'))

const SERVICES_POWER_BI = [
  {
    t: "Power BI Dashboard Development",
    d: "Custom interactive Power BI reports and executive dashboards for sales, finance, HR, operations, and eCommerce. We design visually clear, data-driven reports that track revenue, profit margins, and operational efficiency in real time.",
    s: "Power BI + DAX + SQL"
  },
  {
    t: "SQL & Database Modeling",
    d: "Relational schema design, SQL query optimization, data warehousing foundations, and analytical tables. We structure messy, scattered databases into clean, fast, and reliable single sources of truth for enterprise reporting.",
    s: "SQL + Data Warehousing"
  },
  {
    t: "DAX Measures & KPI Engineering",
    d: "Dynamic KPIs, time-intelligence calculations, and performance-tuned DAX models. Our custom DAX engineering ensures your dashboards calculate complex metrics like YoY growth, retention, and forecasting without slowing down.",
    s: "Power BI + DAX"
  },
  {
    t: "Power Query & ETL Automation",
    d: "Automated data cleaning, transformation, and refresh pipelines across Excel, SQL, and cloud sources. Eliminate manual spreadsheet updates and save your team hours of repetitive work every week with automated ETL workflows.",
    s: "Power Query + ETL"
  },
  {
    t: "Business Intelligence Consulting",
    d: "Reporting audits, metric governance, and BI roadmaps for SMEs, startups, and growing teams. We help business owners identify which metrics actually matter and implement scalable analytics systems globally.",
    s: "BI Strategy + Governance"
  },
]

const SERVICES_AI = [
  {
    t: "Custom SaaS & AI Systems",
    d: "FastAPI + React + AI powered systems for lead gen, social media automation, chatbots, and CRMs. We build modern, scalable web applications and custom AI tools tailored to automate your business operations.",
    s: "FastAPI + React + Postgres"
  },
]

const LIVE_PROJECTS = [
  { 
    title: "Gulf Outreach Hub", 
    desc: "Automated WhatsApp & Email CRM system for B2B outreach and client management.", 
    tags: ["FastAPI", "React", "WhatsApp API"], 
    repo: "https://github.com/affaf12",
    demo: null 
  },
  { 
    title: "NextGen Lead Generator", 
    desc: "AI-powered Google Maps scraper + website analyzer to find and qualify B2B clients automatically.", 
    tags: ["Python", "Playwright", "AI"], 
    repo: "https://github.com/affaf12",
    demo: null 
  },
  { 
    title: "ATS Resume Scorer", 
    desc: "AI tool that scores resumes against job descriptions instantly using keyword and cosine similarity.", 
    tags: ["NLP", "Streamlit", "Python"], 
    repo: "https://github.com/affaf12",
    demo: null 
  }
]

const PROCESS = [
  { n: "01", t: "Submit Your Problem", d: "Fill in the form or chat with the AI Assistant - no need to schedule a long sales call." },
  { n: "02", t: "Instant AI Estimate", d: "Get the recommended tech stack, project timeline, and transparent price instantly." },
  { n: "03", t: "Built by the Founder", d: "The person who analyzes your estimate also writes the code - zero middle-men or hand-offs." },
  { n: "04", t: "Delivered & Supported", d: "You receive a fully working system with full source code ownership, plus post-delivery support." },
]

const WHY_US = [
  { t: "Direct founder access", d: "No account managers or middle-men - the person who estimates your project is the one who writes the code and builds your dashboard." },
  { t: "Real, verifiable work", d: "Every project is public on GitHub - you can inspect the actual repositories, code quality, and live demos rather than just reading claims." },
  { t: "Fast turnaround", d: "Small projects ship in days, not months. We focus on rapid prototyping, automated workflows, and immediate business value." },
  { t: "Full-stack delivery", d: "From the front-end dashboard to the SQL backend, ETL pipeline, and cloud deployment - everything is delivered from one place." },
]

const FAQS = [
  { q: "How long does it take to deliver a project?", a: "Small projects such as a Power BI dashboard, chatbot, or automation script are usually delivered in 2-5 days. For larger or custom SaaS projects, the AI Estimator gives you a realistic timeline right away when you submit your problem." },
  { q: "How is pricing decided?", a: "Every project is different, so there are no fixed one-size-fits-all packages. Fill in the Submit Your Problem form or chat with the AI Assistant - both provide an instant estimate based on your data complexity and scope." },
  { q: "Do I get the source code, or is it only a hosted service?", a: "You get the full source code and full ownership. There is no vendor lock-in, so your internal team can maintain or extend the system anytime." },
  { q: "Can I have my existing dashboards or systems modified?", a: "Absolutely. Improving, fixing, or optimizing existing Power BI dashboards, slow SQL queries, broken DAX measures, or legacy scripts is a very common request. Just describe the issue in Submit Your Problem." },
  { q: "Is support included after delivery?", a: "Yes, bug fixes and small tweaks are covered after delivery to ensure smooth operation. Larger feature additions or new modules can be quoted as new scope." },
  { q: "Where is NextGen Analytics located and who do you serve?", a: "Our office is at L914 Shah Latif Town, Sector 20 B, Karachi 74000, Pakistan. You can call or WhatsApp us at +92 304 2365964. We serve SMEs, startups, and growing businesses in Karachi, across Pakistan, the Gulf region, and worldwide." },
]

function SectionHeading({ eyebrow, title, subtitle }){
  return (
    <div className="mb-10">
      {eyebrow && <div className="inline-flex px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs mb-4">{eyebrow}</div>}
      <h2 className="font-display text-3xl font-bold mb-2">{title}</h2>
      {subtitle && <p className="text-slate-400 max-w-2xl">{subtitle}</p>}
    </div>
  )
}

export default function Landing(){
  return (
    <div className="text-white relative">
      {/* Hero */}
      <div className="max-w-6xl mx-auto px-10 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs mb-6">Power BI • SQL • DAX • AI Automation • Karachi & Worldwide</div>
            
            <h1 className="font-display text-5xl lg:text-6xl font-bold leading-[1.1] mb-6">
              NextGen Analytics: Power BI Dashboards for Timely Insights
            </h1>
            
            <p className="text-slate-400 text-xl max-w-xl mb-6">NextGen Analytics builds custom Power BI dashboards, SQL models, DAX KPIs, and AI automation for SMEs, startups, and growing teams worldwide. Led by Muhammad Affaf in Karachi, Pakistan.</p>
            <p className="text-slate-400 text-base max-w-xl mb-10">Stop relying on slow, outdated Excel spreadsheets and disconnected reports. We transform raw business data into interactive business intelligence systems that expose hidden costs, track key performance indicators, and automate repetitive workflows so you can make faster, smarter decisions.</p>
            <div className="flex flex-wrap gap-4">
              <a href="/portal" className="px-8 py-4 bg-indigo-600 rounded-xl font-bold">Submit Your Problem →</a>
              <a href="#projects" className="px-8 py-4 bg-slate-800 rounded-xl border border-slate-700">View Our Work</a>
            </div>
          </div>
          <div className="h-[360px] lg:h-[440px] hidden md:block">
            <Suspense fallback={<div className="w-full h-full" />}>
              <Hero3D />
            </Suspense>
          </div>
        </div>
      </div>

      <TechMarquee />

      {/* About NextGen Analytics */}
      <div className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-10 py-16">
          <SectionReveal>
            <SectionHeading eyebrow="About" title="About NextGen Analytics" />
            <div className="space-y-4 text-slate-300 text-base leading-relaxed max-w-4xl">
              <p>
                NextGen Analytics helps businesses in Pakistan and worldwide turn raw data into timely insights with clear Power BI dashboards.
              </p>
              <p>
                Our data analytics services include Power BI dashboard development, SQL and database modeling, DAX measures, and Power Query automation. At NextGen Analytics, we focus on simple reports that owners can understand in 2 minutes and use to take decisions.
              </p>
              <p>
                If you need sales, stock, or finance reports, we build custom dashboards that show daily profit, top products, and pending payments in one view.
              </p>
            </div>
          </SectionReveal>
        </div>
      </div>

      {/* NEW: Analytics Consultant Section (High-Intent Keywords) */}
      <div className="border-t border-slate-800 bg-slate-900/20">
        <div className="max-w-6xl mx-auto px-10 py-16">
          <SectionReveal>
            <SectionHeading 
              eyebrow="Consulting" 
              title="Looking for an Analytics Consultant?" 
              subtitle="NextGen Analytics provides dedicated business intelligence and data analytics consulting for SMEs, startups, and growing teams in Karachi and worldwide." 
            />
            <div className="space-y-4 text-slate-300 text-base leading-relaxed max-w-4xl">
              <p>
                If your business is drowning in spreadsheets, disconnected reports, or unreliable data, an experienced <strong>analytics consultant</strong> can help you turn that chaos into clear, actionable dashboards. At NextGen Analytics, we work directly with business owners and operations managers to identify the metrics that actually matter.
              </p>
              <p>
                Our consulting engagements cover Power BI dashboard development, SQL database modeling, DAX KPI engineering, and Power Query ETL automation. Whether you need a one-time dashboard build or ongoing <strong>business intelligence consulting</strong>, we deliver simple reports that your team can understand in 2 minutes and use to make daily decisions.
              </p>
              <p>
                Based in Karachi, Pakistan, we serve clients across Pakistan, the Gulf region, and worldwide. If you are searching for a reliable <strong>Power BI consultant</strong> or <strong>data analytics consultant</strong> who actually builds the solution instead of handing it off to junior staff, you are in the right place.
              </p>
            </div>
          </SectionReveal>
        </div>
      </div>

      {/* Services - Pillar 1: Power BI & Data Analytics */}
      <div className="max-w-6xl mx-auto px-10 pt-20 pb-10">
        <SectionReveal>
          <SectionHeading eyebrow="Core Services" title="Power BI & Data Analytics" subtitle="Dashboards, SQL modeling, DAX engineering, and ETL automation for data-driven businesses." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_POWER_BI.map(c=>(
              <div key={c.t} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-colors">
                <div className="text-xs text-indigo-400 mb-2">{c.s}</div>
                <h3 className="font-bold text-lg mb-2">{c.t}</h3>
                <p className="text-slate-400 text-sm">{c.d}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>

      {/* Services - Pillar 2: AI Automation & SaaS */}
      <div className="max-w-6xl mx-auto px-10 pt-10 pb-20">
        <SectionReveal>
          <SectionHeading eyebrow="AI & Automation" title="Custom AI Systems & SaaS" subtitle="Automation, chatbots, and custom tools for lead gen and business operations." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_AI.map(c=>(
              <div key={c.t} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-colors">
                <div className="text-xs text-indigo-400 mb-2">{c.s}</div>
                <h3 className="font-bold text-lg mb-2">{c.t}</h3>
                <p className="text-slate-400 text-sm">{c.d}</p>
              </div>
            ))}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-colors">
              <div className="text-xs text-indigo-400 mb-2">WhatsApp API</div>
              <h3 className="font-bold text-lg mb-2">CRM & Outreach Automation</h3>
              <p className="text-slate-400 text-sm">Automated WhatsApp, Email, and CRM workflows for B2B outreach and client management.</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-colors">
              <div className="text-xs text-indigo-400 mb-2">Python + AI</div>
              <h3 className="font-bold text-lg mb-2">B2B Lead Generation</h3>
              <p className="text-slate-400 text-sm">AI scraping from Google Maps, LinkedIn, and directories with automated qualification.</p>
            </div>
          </div>
        </SectionReveal>
      </div>

      {/* Live Projects (with direct Repo/Demo links) */}
      <div id="projects" className="border-t border-slate-800 bg-slate-900/30">
        <div className="max-w-6xl mx-auto px-10 py-20">
          <SectionReveal>
            <SectionHeading eyebrow="Live Projects" title="We don't just talk, we build." subtitle="Here are some real, working systems we have built, deployed, and open-sourced." />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {LIVE_PROJECTS.map(p => (
                <div key={p.title} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-colors">
                  <h3 className="font-bold text-xl mb-2">{p.title}</h3>
                  <p className="text-slate-400 text-sm mb-4">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.tags.map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 bg-indigo-500/10 text-indigo-300 rounded-md">{tag}</span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a href={p.repo} target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-400 hover:text-indigo-300 font-semibold">GitHub Repo →</a>
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-400 hover:text-indigo-300 font-semibold">Live Demo →</a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </div>

      {/* Process */}
      <div className="border-t border-slate-800 bg-slate-900/30">
        <div className="max-w-6xl mx-auto px-10 py-20">
          <SectionReveal>
            <SectionHeading eyebrow="Process" title="How it works" subtitle="Four transparent steps, no sales calls required to get started." />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS.map(p=>(
                <div key={p.n} className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                  <div className="font-display text-2xl text-indigo-400 mb-3">{p.n}</div>
                  <h3 className="font-bold mb-2">{p.t}</h3>
                  <p className="text-slate-400 text-sm">{p.d}</p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </div>

      {/* Why us (with GitHub proof link) */}
      <div className="max-w-6xl mx-auto px-10 py-20">
        <SectionReveal>
          <SectionHeading eyebrow="Why Us" title="Why work with NextGen Analytics" subtitle="No agency theatre - just engineering quality, transparent pricing, and real accountability." />
          <div className="grid md:grid-cols-2 gap-6">
            {WHY_US.map(w=>(
              <div key={w.t} className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <h3 className="font-bold text-lg mb-2">{w.t}</h3>
                <p className="text-slate-400 text-sm">{w.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <a href="https://github.com/affaf12" target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-400 hover:text-indigo-300 font-semibold underline">
              Verify our work on GitHub →
            </a>
          </div>
        </SectionReveal>
      </div>

      {/* FAQ */}
      <div className="border-t border-slate-800 bg-slate-900/30">
        <div className="max-w-3xl mx-auto px-10 py-20">
          <SectionReveal>
            <SectionHeading eyebrow="FAQ" title="Frequently asked questions" subtitle="Everything you need to know about working with NextGen Analytics." />
            <FAQAccordion items={FAQS} />
          </SectionReveal>
        </div>
      </div>

      {/* Location / Map */}
      <div className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-10 py-20">
          <SectionReveal>
            <SectionHeading eyebrow="Visit Us" title="NextGen Analytics | Karachi Office" subtitle="Based in Shah Latif Town, Karachi. Serving clients across Pakistan, the Middle East, and worldwide." />
            <p className="text-slate-400 text-sm mb-6 max-w-3xl">
              Whether you are a small business in Karachi looking to automate manual reporting, a startup in Dubai needing investor-ready KPI dashboards, or a global eCommerce brand struggling with fragmented SQL data, our remote-first consulting workflow delivers seamless results across time zones.
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-800 shadow-xl">
              <iframe
                title="NextGen Analytics - Shah Latif Town, Karachi"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.412277233816!2d67.27392667436425!3d24.8497649456872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33d6cf8ed8e63%3A0x3ecbf326e3745879!2sNextGen%20Analytics!5e0!3m2!1sen!2s!4v1798710549801!5m2!1sen!2s"
                width="100%"
                height="400"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 mt-4 text-sm text-slate-400">
              <p>L914 Shah Latif Town, Sector 20 B, Karachi 74000 · <a href="tel:+923042365964" className="text-indigo-400 hover:underline">+92 304 2365964</a></p>
              <a
                href="https://maps.google.com/maps?cid=4524977598974154873"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-400 hover:text-indigo-300 underline underline-offset-4"
              >
                Open on Google Maps →
              </a>
            </div>
          </SectionReveal>
        </div>
      </div>

      {/* Final CTA */}
      <div className="max-w-6xl mx-auto px-10 py-20">
        <SectionReveal className="p-10 md:p-16 rounded-3xl bg-indigo-600/10 border border-indigo-500/20 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Have a problem worth solving?</h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">Tell us what's broken or missing in your data workflow - we'll tell you exactly how we'd fix it, for free, in minutes.</p>
          <a href="/portal" className="inline-block px-8 py-4 bg-indigo-600 rounded-xl font-bold">Submit Your Problem →</a>
        </SectionReveal>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/923042365964" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg z-50 transition-transform hover:scale-110 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
    </div>
  )
}
