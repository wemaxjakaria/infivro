'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

interface FaqItem {
  question: string
  answer: string
}

const leftFaq: FaqItem[] = [
  { question: 'What is Zainiklab?', answer: 'A product and engineering partner building modern web and mobile solutions.' },
  { question: 'What services does Zainiklab offer?', answer: 'UI/UX design, web/mobile development, SaaS, no-code, and consulting.' },
  { question: 'Who are Zainiklab\'s typical clients?', answer: 'Startups, SMEs, and enterprises looking to build or modernize products.' },
  { question: 'What makes Zainiklab unique?', answer: 'Design-first approach, senior engineers, and measurable business impact.' },
  { question: 'What industries does Zainiklab specialize in?', answer: 'Fintech, healthtech, e‑commerce, education, and SaaS B2B.' },
  { question: 'How does Zainiklab approach project development?', answer: 'Discovery → design → agile sprints → QA → launch → support.' },
  { question: 'What technologies does Zainiklab work with?', answer: 'Next.js, React Native, Node.js, PostgreSQL, AWS, and more.' },
  { question: 'Can Zainiklab help with redesigning an existing product?', answer: 'Yes, we run audits, mapping, and phased redesigns with minimal risk.' },
  { question: 'Does Zainiklab provide digital marketing services?', answer: 'We partner with marketing teams and integrate analytics and SEO.' },
]

const rightFaq: FaqItem[] = [
  { question: 'How does Zainiklab ensure quality in its projects?', answer: 'Automated tests, code reviews, QA pipelines, and design QA checklists.' },
  { question: 'Does Zainiklab offer maintenance and support completion?', answer: 'Yes, via flexible retainers covering monitoring, updates, and bug fixes.' },
  { question: 'What is Zainiklab\'s approach to UI/UX design?', answer: 'Research-driven: personas, flows, wireframes, prototypes, and usability tests.' },
  { question: 'How long does a typical project take to complete at Zainiklab?', answer: 'MVPs 6–10 weeks; complex platforms 3–6 months depending on scope.' },
  { question: 'Can Zainiklab help with web and mobile app development?', answer: 'Yes, single codebase options and native integrations as needed.' },
  { question: 'What\'s the first step to working with Zainiklab?', answer: 'Book a discovery call to align on goals, scope, and timeline.' },
  { question: 'Does Zainiklab work with clients worldwide?', answer: 'Yes, with async-first collaboration and overlapping hours.' },
  { question: 'How does Zainiklab handle data security and privacy?', answer: 'Best practices: OWASP, least-privilege, encryption, and backups.' },
  { question: 'How can I get a quote for my project from Zainiklab?', answer: 'Share your brief; we return a tailored proposal and timeline.' },
]

function AccordionItem({ item }: { item: FaqItem }) {
  const [open, setOpen] = useState(false)
  const id = item.question.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  return (
    <div className={`rounded-xl border ${open ? 'border-gray-300 shadow-sm' : 'border-gray-200'} bg-white transition-all`}>
      <button
        aria-expanded={open}
        aria-controls={`panel-${id}`}
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left px-4 py-3"
      >
        <span className="text-sm text-gray-800">{item.question}</span>
        <Plus className={`w-4 h-4 text-gray-500 transition-transform ${open ? 'rotate-45' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`panel-${id}`}
            role="region"
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 text-sm text-gray-600">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Frequently Asked Question.</h2>
          <p className="mt-3 text-sm text-gray-500">Our clients are at the heart of everything we do, and their positive feedback is a testament to the quality of our service.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            {leftFaq.map((i) => (
              <AccordionItem key={i.question} item={i} />
            ))}
          </div>
          <div className="space-y-3">
            {rightFaq.map((i) => (
              <AccordionItem key={i.question} item={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
