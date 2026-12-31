import { Link } from 'react-router-dom'
import SectionReveal from '../components/SectionReveal.jsx'

export default function Services(){
  return (
    <div className="text-white max-w-5xl mx-auto px-10 py-20">
      
      {/* Header */}
      <SectionReveal className="mb-16">
        <div className="inline-flex px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs mb-4">Our Services</div>
        <h1 className="font-display text-4xl lg:text-5xl font-bold mb-4">
          Power BI, AI & Data Analytics Services
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl">
          NextGen Analytics builds systems that solve real business problems. Based in Karachi, serving clients across Pakistan and worldwide.
        </p>
      </SectionReveal>

      {/* Service 1: Power BI */}
      <SectionReveal className="mb-16">
        <div id="power-bi" className="p-8 rounded-2xl bg-slate-900 border border-slate-800">
          <h2 className="font-display text-3xl font-bold mb-4">Power BI Dashboard Development</h2>
          <p className="text-slate-300 text-base leading-relaxed mb-6">
            NextGen Analytics builds custom Power BI dashboards for businesses in Karachi and worldwide. We turn messy data into clear, timely insights so owners and managers can make decisions in minutes, not days. Whether you need sales, finance, HR, or operations dashboards, we design interactive reports that expose hidden costs and track key performance indicators in real time.
          </p>
          <h3 className="font-bold text-lg mb-3">What we deliver:</h3>
          <ul className="text-slate-400 space-y-2 mb-8">
            <li>• Executive dashboards for sales, finance, HR, and operations</li>
            <li>• Custom DAX measures, KPI engineering, and time-intelligence calculations</li>
            <li>• SQL data modeling and Power Query ETL automation</li>
            <li>• Automated data refresh pipelines across Excel, SQL, and cloud sources</li>
            <li>• Simple reports that owners can understand in 2 minutes</li>
          </ul>
          <a href="/portal" className="inline-block px-6 py-3 bg-indigo-600 rounded-xl font-bold">Get a Quote for Power BI →</a>
        </div>
      </SectionReveal>

      {/* Service 2: AI Automation */}
      <SectionReveal className="mb-16">
        <div id="ai-automation" className="p-8 rounded-2xl bg-slate-900 border border-slate-800">
          <h2 className="font-display text-3xl font-bold mb-4">AI Automation & Custom AI Systems</h2>
          <p className="text-slate-300 text-base leading-relaxed mb-6">
            NextGen Analytics builds practical AI systems for businesses in Karachi and worldwide. We automate repetitive workflows, build smart chatbots, and create custom AI tools that save time and money. From lead qualification to customer support, our AI systems are built with modern LLM APIs, Python, and FastAPI.
          </p>
          <h3 className="font-bold text-lg mb-3">What we deliver:</h3>
          <ul className="text-slate-400 space-y-2 mb-8">
            <li>• Custom AI chatbots for customer support and lead qualification</li>
            <li>• Workflow automation using Python, FastAPI, and modern LLM APIs</li>
            <li>• AI agents for repetitive tasks and business process automation</li>
            <li>• Integration with your existing tools, databases, and CRMs</li>
            <li>• Full source code ownership and post-delivery support</li>
          </ul>
          <a href="/portal" className="inline-block px-6 py-3 bg-indigo-600 rounded-xl font-bold">Get a Quote for AI Automation →</a>
        </div>
      </SectionReveal>

      {/* Service 3: Lead Generation */}
      <SectionReveal className="mb-16">
        <div id="lead-generation" className="p-8 rounded-2xl bg-slate-900 border border-slate-800">
          <h2 className="font-display text-3xl font-bold mb-4">Automated B2B Lead Generation</h2>
          <p className="text-slate-300 text-base leading-relaxed mb-6">
            NextGen Analytics builds automated lead generation systems that find, qualify, and organize B2B clients for you. Built for businesses in Karachi, Pakistan, and worldwide, our systems scrape Google Maps, analyze websites with AI, and automate outreach via email and WhatsApp.
          </p>
          <h3 className="font-bold text-lg mb-3">What we deliver:</h3>
          <ul className="text-slate-400 space-y-2 mb-8">
            <li>• Automated scraping from Google Maps, LinkedIn, and business directories</li>
            <li>• AI-powered website analysis and lead qualification</li>
            <li>• Automated email and WhatsApp outreach systems</li>
            <li>• CRM integration to track and manage leads</li>
            <li>• Custom dashboards to monitor lead quality and conversion</li>
          </ul>
          <a href="/portal" className="inline-block px-6 py-3 bg-indigo-600 rounded-xl font-bold">Get a Quote for Lead Gen →</a>
        </div>
      </SectionReveal>

      {/* CTA */}
      <SectionReveal className="p-8 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 text-center">
        <h3 className="font-bold text-xl mb-2">Ready to start?</h3>
        <p className="text-slate-400 text-sm mb-6">Tell us what you need, and we'll get back with an instant estimate.</p>
        <a href="/portal" className="inline-block px-8 py-3 bg-indigo-600 rounded-xl font-bold">Submit Your Problem →</a>
      </SectionReveal>

    </div>
  )
}
