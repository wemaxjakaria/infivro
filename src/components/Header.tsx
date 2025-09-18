'use client'

import { useState } from 'react'
import { ChevronDown, Boxes, Wrench, Smartphone, Globe, Layers, Settings, Rocket, Cpu } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [active, setActive] = useState<'Home' | 'Products' | 'Services' | 'Blog'>('Services')
  const [hoveredMenu, setHoveredMenu] = useState<'Products' | 'Services' | null>(null)

  const navItems: { label: 'Home' | 'Products' | 'Services' | 'Blog'; hasDropdown?: boolean }[] = [
    { label: 'Home' },
    { label: 'Products', hasDropdown: true },
    { label: 'Services', hasDropdown: true },
    { label: 'Blog' },
  ]

  const products = [
    { title: 'LMSZai', desc: 'Learning management system with (saas).', icon: Boxes },
    { title: 'Zaioporty', desc: 'Home & property management laravel script.', icon: Layers },
    { title: 'Zaialumni', desc: 'Alumni association laravel Script.', icon: Globe },
    { title: 'Zaigency', desc: 'Services, clients & teams management laravel script.', icon: Settings },
    { title: 'Zaisub', desc: 'Subscription & billing management laravel script.', icon: Rocket },
    { title: 'Deskzai', desc: 'Customer support system | helpdesk.', icon: Wrench },
    { title: 'ZaiKIP', desc: 'KPI management laravel script.', icon: Cpu },
    { title: 'Studylifter', desc: 'Study abroad CRM for agents.', icon: Smartphone },
    { title: 'Propella', desc: 'Real Estate CRM to manage leads.', icon: Rocket },
  ]

  const services = [
    { title: 'UI/UX Design', desc: 'Designing intuitive, user-focused experiences.', icon: Layers },
    { title: 'Web Solution', desc: 'Transforming ideas into dynamic solutions.', icon: Globe },
    { title: 'Web App Development', desc: 'Creating user-friendly web apps.', icon: Boxes },
    { title: 'Mobile App Development', desc: 'Customized, engaging mobile apps.', icon: Smartphone },
    { title: 'No Code Development', desc: 'Responsive websites with Webflow.', icon: Settings },
    { title: 'SaaS Product Development', desc: 'Scalable cloud-based solutions.', icon: Rocket },
    { title: 'Motion Animation', desc: 'Captivating animated visuals.', icon: Cpu },
    { title: 'Installation Service', desc: 'Tailored solutions precisely.', icon: Wrench },
  ]

  const menu = hoveredMenu === 'Products' ? products : services

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0c0a13]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
              <div className="w-3.5 h-3.5 rounded-sm bg-white" />
            </div>
            <span className="text-white text-xl font-extrabold tracking-tight">Zainik Lab</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:block relative">
            <nav className="flex items-center gap-6"
              onMouseLeave={() => setHoveredMenu(null)}
            >
              {navItems.map((item) => {
                const isActive = active === item.label
                const showDropdown = item.hasDropdown && hoveredMenu === item.label
                return (
                  <div key={item.label} className="relative">
                    <button
                      onMouseEnter={() => item.hasDropdown && setHoveredMenu(item.label as 'Products' | 'Services')}
                      onFocus={() => item.hasDropdown && setHoveredMenu(item.label as 'Products' | 'Services')}
                      onClick={() => setActive(item.label)}
                      className={`group relative flex items-center gap-1 text-sm transition-colors ${
                        isActive ? 'text-white' : 'text-white/70 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.hasDropdown && (
                        <ChevronDown className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
                      )}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-emerald-400"
                        />
                      )}
                    </button>

                    {/* Dropdown panel */}
                    <AnimatePresence>
                      {showDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 -translate-x-1/2 top-10 w-[680px]"
                          onMouseEnter={() => setHoveredMenu(item.label as 'Products' | 'Services')}
                        >
                          <div className="rounded-2xl border border-white/10 bg-white text-gray-900 shadow-xl overflow-hidden">
                            <div className="grid grid-cols-3 gap-4 p-4">
                              {(item.label === 'Products' ? products : services).slice(0,9).map((card) => (
                                <a key={card.title} href="#" className="group rounded-xl border border-gray-200 hover:border-gray-300 bg-white p-4 transition-colors">
                                  <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-600/10 flex items-center justify-center">
                                      <card.icon className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    <div>
                                      <p className="font-semibold text-sm text-gray-900 group-hover:text-gray-950">{card.title}</p>
                                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">{card.desc}</p>
                                    </div>
                                  </div>
                                </a>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </nav>
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className="rounded-full bg-emerald-400/90 hover:bg-emerald-400 text-gray-900 font-semibold px-4 py-2 text-sm transition-colors"
            >
              Contact With Us
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white/80 hover:text-white"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <nav className="flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    setActive(item.label)
                    setIsMenuOpen(false)
                  }}
                  className={`flex items-center justify-between px-1 py-2 text-left text-sm ${
                    active === item.label ? 'text-white' : 'text-white/70'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && <ChevronDown className="w-4 h-4 opacity-70" />}
                </button>
              ))}
              <a
                href="#contact"
                className="mt-2 inline-flex w-fit rounded-full bg-emerald-400/90 hover:bg-emerald-400 text-gray-900 font-semibold px-4 py-2 text-sm"
              >
                Contact With Us
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
