import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Gym Management Software',
    category: 'SaaS Application',
    description:
      'Developed a complete gym management system with member registration, membership plans, attendance tracking, trainer management, payment history, and admin dashboard for efficient gym operations.',
    tech: ['React.js', 'Next.js', 'Material UI', 'REST APIs'],
    link: '#',
  },
  {
    title: 'ERP Management System',
    category: 'Enterprise Software',
    description:
      'Built an ERP platform featuring employee management, customer records, inventory tracking, billing, reports, analytics dashboards, and role-based access control for streamlined business operations.',
    tech: ['React.js', 'Redux Toolkit', 'Material UI', 'REST APIs'],
    link: '#',
  },
  {
    title: 'WhatsApp Automation Platform',
    category: 'Business Automation',
    description:
      'Developed a WhatsApp automation platform for sending bulk messages, managing customer interactions, automated replies, campaign scheduling, and lead engagement using WhatsApp Business API integration.',
    tech: ['React.js', 'Node.js', 'WhatsApp Business API', 'REST APIs'],
    link: '#',
  },
  {
    title: 'AI UI to Code Generator',
    category: 'AI Powered Application',
    description:
      'Built an AI-powered tool that transforms UI screenshots into clean React.js or HTML components using OCR, computer vision, and LLM APIs, accelerating frontend development.',
    tech: ['React.js', 'Python', 'OpenAI API', 'OCR'],
    link: '#',
  },
  {
    title: 'Disney Interior',
    category: 'Freelance Project',
    description:
      'Created a premium interior design website with responsive layouts, smooth animations, reusable components, and performance-optimized frontend for a modern user experience.',
    tech: ['Next.js', 'React.js', 'Material UI', 'Framer Motion'],
    link: 'https://disneyinterior.in',
  },
  
];

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 1, ease: 'easeOut' }
}

export function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div {...fadeInUp} className="mb-16">
          <span className="text-sm text-gray-500 tracking-widest uppercase">Featured Work</span>
          <div className="w-6 h-px bg-gray-600 mt-2" />
        </motion.div>

        <motion.h2
          {...fadeInUp}
          className="font-display text-[10vw] lg:text-section leading-none tracking-tight mb-16 lg:mb-24"
        >
          PROJECTS
        </motion.h2>

        {/* Projects */}
        <div className="space-y-0">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: index * 0.1 }}
              className="border-t border-gray-800 py-8 md:py-12 lg:py-16 group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                {/* Left Column - Title & Category */}
                <div className="lg:col-span-5">
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-light text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-500 tracking-widest uppercase">
                    {project.category}
                  </p>
                </div>

                {/* Middle Column - Description */}
                <div className="lg:col-span-5">
                  <p className="text-gray-400 leading-relaxed mb-6 text-sm lg:text-base">
                    {project.description}
                  </p>
                </div>

                {/* Right Column - Tech */}
                <div className="lg:col-span-2">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-xs text-gray-500 border border-gray-800 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
          <div className="border-t border-gray-800" />
        </div>
      </div>
    </section>
  )
}
