import { motion } from 'framer-motion'

const certifications = [
  {
    title: 'Frontend Development',
    organization: 'Besant Technologies',
    year: '2022',
    link: '#',
  },
]

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: 'easeOut' }
}

export function Certifications() {
  return (
    <section id="certifications" className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div {...fadeInUp} className="mb-16">
          <span className="text-sm text-gray-500 tracking-widest uppercase">Credentials</span>
          <div className="w-6 h-px bg-gray-600 mt-2" />
        </motion.div>

        <motion.h2
          {...fadeInUp}
          className="font-display text-[10vw] lg:text-section leading-none tracking-tight mb-16 lg:mb-24"
        >
          CERTIFICATIONS
        </motion.h2>

        {/* Certifications List */}
        <div className="space-y-0">
          {certifications.map((cert, index) => (
            <motion.a
              key={cert.title}
              href={cert.link}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="block border-t border-gray-800 py-6 md:py-8 group hover:bg-gray-900/30 transition-colors px-4 -mx-4"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4">
                <div>
                  <h3 className="text-lg md:text-xl lg:text-2xl text-white font-light group-hover:text-gray-300 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 md:mt-2">
                    {cert.organization}
                  </p>
                </div>
                <span className="text-sm text-gray-600">{cert.year}</span>
              </div>
            </motion.a>
          ))}
          <div className="border-t border-gray-800" />
        </div>

        {/* Future Certifications Note */}
        <motion.div
          {...fadeInUp}
          className="mt-12 lg:mt-16"
        >
          <p className="text-sm text-gray-500 tracking-widest uppercase mb-4">
            Up Next
          </p>
          <ul className="space-y-2 text-gray-400 text-sm lg:text-base">
            <li>React Advanced Concepts & Patterns</li>
            <li>AI & Machine Learning Fundamentals</li>
            <li>Full-Stack Development</li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
