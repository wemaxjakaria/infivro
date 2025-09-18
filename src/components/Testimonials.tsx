'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      quote: "They took the time to understand my brand and target audience, and developed a marketing strategy that perfectly captured our essence. their creative campaigns led to a significant",
      name: "Malina Gonze",
      company: "The Five .inc",
      isHighlighted: false
    },
    {
      quote: "They took the time to understand my brand and target audience, and developed a marketing strategy that perfectly captured our essence. their creative campaigns led to a significant",
      name: "Malina Gonze", 
      company: "The Five .inc",
      isHighlighted: false
    },
    {
      quote: "They took the time to understand my brand and target audience, and developed a marketing strategy that perfectly captured our essence. their creative campaigns led to a significant increase in sales, and their expertise helped us secure a valuable partnership with another company",
      name: "Andrew Colley",
      company: "ADAMA Software",
      isHighlighted: true
    },
    {
      quote: "They took the time to understand my brand and target audience, and developed a marketing strategy that perfectly captured our essence. their creative campaigns led to a significant",
      name: "Malina Gonze",
      company: "The Five .inc", 
      isHighlighted: false
    },
    {
      quote: "They took the time to understand my brand and target audience, and developed a marketing strategy that perfectly captured our essence. their creative campaigns led to a significant increase in sales, and their expertise helped us secure a valuable partnership with another company",
      name: "Andrew Colley",
      company: "ADAMA Software",
      isHighlighted: true
    },
    {
      quote: "They took the time to understand my brand and target audience, and developed a marketing strategy that perfectly captured our essence. their creative campaigns led to a significant",
      name: "Malina Gonze",
      company: "The Five .inc",
      isHighlighted: false
    },
    {
      quote: "They took the time to understand my brand and target audience, and developed a marketing strategy that perfectly captured our essence. their creative campaigns led to a significant",
      name: "Malina Gonze",
      company: "The Five .inc",
      isHighlighted: false
    }
  ]

  // Duplicate testimonials for seamless marquee
  const duplicatedTestimonials = [...testimonials, ...testimonials]

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 relative"
        >
          <div className="relative inline-block">
            {/* Background pattern */}
            <div className="absolute inset-0 -m-8 opacity-10">
              <div className="w-full h-full bg-gradient-radial from-gray-300 to-transparent rounded-full"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 border border-gray-300 rounded-full"></div>
                <div className="absolute w-16 h-16 border border-gray-300 rounded-full"></div>
              </div>
            </div>
            
            <div className="relative bg-gray-100 px-8 py-4 rounded-2xl inline-block">
              <h2 className="text-lg font-semibold text-gray-600 uppercase tracking-wider">
                CUSTOMERS OBSERVATION
              </h2>
            </div>
          </div>
        </motion.div>

        {/* Marquee Container */}
        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{
              x: [0, -((320 + 24) * testimonials.length)] // Move by width of one set of cards
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              },
            }}
            style={{ width: `${duplicatedTestimonials.length * (320 + 24)}px` }}
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex-shrink-0 w-80 p-8 rounded-2xl relative ${
                  testimonial.isHighlighted
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {/* Quote Icon */}
                <div className={`absolute bottom-4 right-4 ${
                  testimonial.isHighlighted ? 'text-gray-700' : 'text-gray-300'
                }`}>
                  <Quote size={48} />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <p className="text-sm leading-relaxed mb-6 pr-8">
                    "{testimonial.quote}"
                  </p>
                  
                  <div>
                    <h4 className={`font-bold text-lg mb-1 ${
                      testimonial.isHighlighted ? 'text-white' : 'text-gray-900'
                    }`}>
                      {testimonial.name}
                    </h4>
                    <p className={`text-sm ${
                      testimonial.isHighlighted ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}