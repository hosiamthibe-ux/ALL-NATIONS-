/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Globe, 
  Shield, 
  TrendingUp, 
  Users, 
  ChevronRight, 
  Mail, 
  Phone, 
  MapPin,
  ArrowUpRight,
  Award,
  Target,
  Briefcase
} from "lucide-react";

const SectionLabel = ({ num, title }: { num: string; title: string }) => (
  <div className="flex items-center gap-4 mb-8 mt-14">
    <span className="font-serif text-[0.7rem] tracking-[0.2em] text-gold bg-gold-dim border border-gold/30 rounded-[2px] px-2.5 py-1 uppercase">
      {num}
    </span>
    <h2 className="font-serif text-2xl font-bold text-white">{title}</h2>
    <div className="flex-1 h-[1px] bg-linear-to-r from-dark-border to-transparent" />
  </div>
);

const GoalCell = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <motion.div 
    whileHover={{ backgroundColor: "rgba(201, 168, 76, 0.05)" }}
    className="bg-dark-card p-6 border border-dark-border"
  >
    <Icon className="w-6 h-6 text-gold mb-4" />
    <h4 className="text-gold-light font-medium text-sm mb-2 uppercase tracking-wider">{title}</h4>
    <p className="text-muted text-sm leading-relaxed">{description}</p>
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-dark selection:bg-gold/30 selection:text-gold-light">
      {/* Header */}
      <header className="border-b border-dark-border px-8 md:px-16 pt-12 pb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-radial-[at_center] from-gold/10 to-transparent pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="font-serif text-[0.7rem] font-normal tracking-[0.25em] text-gold uppercase mb-2">
            Corporate Identity
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-black text-white leading-tight">
            ALL <span className="text-gold">NATIONS</span>
            <br />
            <span className="text-[0.5em] font-light tracking-widest opacity-50 uppercase">(PTY) LTD</span>
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-right text-[0.78rem] text-muted leading-relaxed"
        >
          <div>Document Ref: <strong className="text-gold-light font-medium">AN-WP-2026</strong></div>
          <div>Revision: <strong className="text-gold-light font-medium">04.13.A</strong></div>
          <div>Status: <strong className="text-gold-light font-medium">Strategic Planning</strong></div>
        </motion.div>
      </header>

      <main className="max-w-6xl mx-auto px-8 md:px-16 pb-20">
        {/* Intro */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-dark-card border border-dark-border border-l-[3px] border-l-gold rounded-[4px] p-8 mt-12 text-[#C2BDB4] text-[0.93rem] leading-relaxed"
        >
          <p>
            Welcome to the strategic blueprint for <strong className="text-gold-light font-medium">ALL NATIONS (PTY) LTD</strong>. 
            Our mission is to bridge global markets through innovative trade solutions, sustainable development, 
            and unwavering commitment to excellence. This document outlines our core objectives and the 
            architectural vision for our digital presence.
          </p>
        </motion.div>

        {/* Strategic Goals */}
        <SectionLabel num="01" title="Strategic Objectives" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-dark-border border border-dark-border rounded-[4px] overflow-hidden">
          <GoalCell 
            icon={Globe} 
            title="Global Reach" 
            description="Expanding our footprint across six continents with localized expertise and global standards."
          />
          <GoalCell 
            icon={Shield} 
            title="Integrity" 
            description="Building trust through transparent operations and rigorous ethical frameworks in every transaction."
          />
          <GoalCell 
            icon={TrendingUp} 
            title="Growth" 
            description="Driving sustainable value for stakeholders through diversified portfolios and market agility."
          />
          <GoalCell 
            icon={Users} 
            title="Community" 
            description="Empowering local economies and fostering inclusive development in the regions we serve."
          />
        </div>

        {/* Core Services */}
        <SectionLabel num="02" title="Core Services" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "International Trade", desc: "Seamless logistics and supply chain management for global commodities.", icon: Briefcase },
            { title: "Strategic Consulting", desc: "Expert guidance on market entry, risk assessment, and operational scaling.", icon: Target },
            { title: "Investment Management", desc: "Tailored financial solutions and asset management for high-growth sectors.", icon: Award },
          ].map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-dark-card border border-dark-border p-8 rounded-lg hover:border-gold/50 transition-colors"
            >
              <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <service.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-4">{service.title}</h3>
              <p className="text-muted text-sm mb-6">{service.desc}</p>
              <button className="flex items-center gap-2 text-gold text-xs font-medium uppercase tracking-widest hover:text-gold-light transition-colors">
                Learn More <ArrowUpRight className="w-3 h-3" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Contact Section */}
        <SectionLabel num="03" title="Connect With Us" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-3xl font-serif font-bold text-white leading-tight">
              Ready to discuss your <br />
              <span className="text-gold italic">next global venture?</span>
            </h3>
            <p className="text-muted max-w-md">
              Our team of experts is available for consultation across multiple time zones. 
              Reach out to begin a partnership built on excellence.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-sm">
                <div className="w-10 h-10 rounded-full border border-dark-border flex items-center justify-center text-gold">
                  <Mail className="w-4 h-4" />
                </div>
                <span>contact@allnations.corp</span>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="w-10 h-10 rounded-full border border-dark-border flex items-center justify-center text-gold">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+27 (0) 11 456 7890</span>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="w-10 h-10 rounded-full border border-dark-border flex items-center justify-center text-gold">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>Sandton City, Johannesburg, South Africa</span>
              </div>
            </div>
          </div>

          <form className="bg-dark-card border border-dark-border p-8 rounded-lg space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted font-bold">First Name</label>
                <input type="text" className="w-full bg-dark border border-dark-border rounded px-4 py-3 text-sm focus:border-gold outline-hidden transition-colors" placeholder="John" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted font-bold">Last Name</label>
                <input type="text" className="w-full bg-dark border border-dark-border rounded px-4 py-3 text-sm focus:border-gold outline-hidden transition-colors" placeholder="Doe" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted font-bold">Email Address</label>
              <input type="email" className="w-full bg-dark border border-dark-border rounded px-4 py-3 text-sm focus:border-gold outline-hidden transition-colors" placeholder="john@example.com" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted font-bold">Message</label>
              <textarea rows={4} className="w-full bg-dark border border-dark-border rounded px-4 py-3 text-sm focus:border-gold outline-hidden transition-colors resize-none" placeholder="How can we help you?" />
            </div>
            <button className="w-full bg-gold hover:bg-gold-light text-dark font-bold py-4 rounded transition-colors flex items-center justify-center gap-2 group">
              Send Inquiry <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-dark-border px-8 md:px-16 py-12 bg-dark-card/50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <div className="font-serif text-xl font-black text-white mb-2">
              ALL <span className="text-gold">NATIONS</span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted">Excellence Without Borders</p>
          </div>
          
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-muted font-bold">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-colors">Compliance</a>
          </div>

          <div className="text-[10px] text-muted">
            &copy; 2026 ALL NATIONS (PTY) LTD. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}

