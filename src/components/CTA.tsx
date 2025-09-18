"use client"

import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gray-900">
          {/* moving lights */}
          <motion.div
            className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-fuchsia-500/30 blur-3xl"
            animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-cyan-400/30 blur-3xl"
            animate={{ x: [0, -80, 0], y: [0, -30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="relative px-8 py-16 md:py-20">
            <p className="text-sm text-gray-400">Got a project in mind?</p>
            <h3 className="mt-2 text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              LET’S DISCUSS IN
              <br />
              DETAILS.
            </h3>
            <div className="mt-6">
              <a
                href="#contact"
                className="inline-flex items-center rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-gray-900 hover:bg-emerald-300 transition-colors"
              >
                Schedule A Call
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
