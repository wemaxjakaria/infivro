'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { 
  Globe, 
  Monitor, 
  Smartphone, 
  Code, 
  Cloud, 
  Play,
  Palette
} from 'lucide-react'
import { useState } from 'react'

export default function Services() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0)

  const featuredService = {
    title: "UI/UX DESIGN",
    tags: ["Website UI", "Mobile App UI", "Web App UI", "Admin Panel & Dashboard"],
    icon: Palette
  }

  const services = [
    {
      title: "WEB SOLUTION",
      icon: Globe
    },
    {
      title: "WEB APP DEVELOPMENT", 
      icon: Monitor
    },
    {
      title: "MOBILE APP DEVELOPMENT",
      icon: Smartphone
    },
    {
      title: "NO CODE DEVELOPMENT",
      icon: Code
    },
    {
      title: "SAAS PRODUCT DEVELOPMENT",
      icon: Cloud
    },
    {
      title: "MOTION ANIMATION",
      icon: Play
    }
  ]

  const ease = [0.22, 1, 0.36, 1] as const

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease
      }
    }
  }

  const featuredVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease
      }
    }
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          {/* Section Title */}
          <motion.div 
            variants={itemVariants}
            className="text-center mb-16"
          >
            <p className="text-sm text-gray-400 uppercase tracking-wider mb-4">
              OUR SERVICES
            </p>
          </motion.div>

          {/* Featured Service */}
          <motion.div
            variants={featuredVariants}
            className="mb-16"
          >
            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-3xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center"
                  >
                    <featuredService.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-green-600 mb-4">
                      {featuredService.title}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {featuredService.tags.map((tag, index) => (
                        <motion.span
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1, duration: 0.3 }}
                          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-medium"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 border-2 border-green-500 text-green-500 rounded-full font-semibold hover:bg-green-500 hover:text-white transition-colors duration-300"
                >
                  Learn More
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Services List */}
          <motion.div
            variants={containerVariants}
            className="space-y-4"
          >
            {services.map((service, index) => {
              const isActive = activeIndex === index
              return (
                <motion.button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 10, transition: { duration: 0.2 } }}
                  className={`w-full text-left flex items-center gap-6 p-6 rounded-2xl transition-colors duration-300 group cursor-pointer ${
                    isActive ? 'bg-gray-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <motion.div
                    layout
                    animate={isActive ? { scale: 1.1, rotate: 0 } : { scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300 ${
                      isActive ? 'bg-green-500' : 'bg-gray-800 group-hover:bg-gray-700'
                    }`}
                  >
                    <service.icon className={`w-6 h-6 ${isActive ? 'text-white' : 'text-white'}`} />
                  </motion.div>
                  <div className="flex items-center gap-4 flex-1">
                    <motion.h3
                      layout
                      className={`text-xl font-bold transition-colors duration-300 ${
                        isActive ? 'text-white' : 'text-gray-800 group-hover:text-gray-900'
                      }`}
                    >
                      {service.title}
                    </motion.h3>
                    {index < services.length - 1 && (
                      <div className={`flex-1 h-px ml-4 transition-colors ${isActive ? 'bg-gray-700' : 'bg-gray-200'}`} />
                    )}
                  </div>

                  <AnimatePresence>
                    {isActive && (
                      <motion.span
                        layoutId="active-pill"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="ml-auto text-xs font-semibold text-green-400"
                      >
                        ACTIVE
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
