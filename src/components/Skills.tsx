// import { motion } from 'framer-motion'

// const skills = [
//   'React.js',
//   'JavaScript (ES6+)',
//   'HTML5',
//   'CSS3',
//   'Material UI',
//   'Tailwind CSS',
//   'Redux Toolkit',
//   'REST APIs',
//   'Git & GitHub',
//   'TypeScript',
//   'Python (Learning)',
//   'AI & LLM Basics',
// ]

// const fadeInUp = {
//   initial: { opacity: 0, y: 40 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, margin: '-100px' },
//   transition: { duration: 0.8, ease: 'easeOut' }
// }

// export function Skills() {
//   return (
//     <section id="skills" className="section-padding bg-[#0d0d0d]">
//       <div className="max-w-7xl mx-auto">
//         {/* Section Title */}
//         <motion.div {...fadeInUp} className="mb-16">
//           <span className="text-sm text-gray-500 tracking-widest uppercase">Expertise</span>
//           <div className="w-6 h-px bg-gray-600 mt-2" />
//         </motion.div>

//         <motion.h2
//           {...fadeInUp}
//           className="font-display text-[10vw] lg:text-section leading-none tracking-tight mb-12 lg:mb-20"
//         >
//           SKILLS
//         </motion.h2>

//         {/* Skills List */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4 lg:gap-y-6">
//           {skills.map((skill, index) => (
//             <motion.div
//               key={skill}
//               initial={{ opacity: 0, x: -20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6, delay: index * 0.1 }}
//               className="border-b border-gray-800 pb-4"
//             >
//               <span className="text-lg md:text-xl lg:text-2xl text-gray-300 font-light">
//                 {skill}
//               </span>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { 
  Code2, Palette, Database, Brain, 
  Layers, Zap, Sparkles, ArrowRight,
  Cpu, Globe, Terminal, Boxes,
  Monitor, Smartphone, Server, Cloud,
  GitBranch, Package, Wrench, Keyboard
} from 'lucide-react'

const skillCategories = [
  {
    category: 'Frontend Core',
    icon: Code2,
    description: 'Building robust, scalable user interfaces',
    skills: [
      { name: 'React.js', expertise: 'Advanced component architecture, hooks, context API' },
      { name: 'JavaScript (ES6+)', expertise: 'Async programming, closures, modern patterns' },
      { name: 'TypeScript', expertise: 'Type safety, generics, interface design' },
      { name: 'HTML5', expertise: 'Semantic markup, accessibility, SEO' },
      { name: 'CSS3', expertise: 'Flexbox, Grid, animations, custom properties' },
    ]
  },
  {
    category: 'UI & Styling',
    icon: Palette,
    description: 'Creating polished, responsive designs',
    skills: [
      { name: 'Material UI', expertise: 'Component customization, theming, responsive layouts' },
      { name: 'Tailwind CSS', expertise: 'Utility-first CSS, design systems, dark mode' },
      { name: 'Responsive Design', expertise: 'Mobile-first approach, breakpoints, fluid layouts' },
      { name: 'Framer Motion', expertise: 'Page transitions, micro-interactions, gestures' },
    ]
  },
  {
    category: 'State & APIs',
    icon: Database,
    description: 'Managing data flow and integrations',
    skills: [
      { name: 'Redux Toolkit', expertise: 'Global state management, middleware, slices' },
      { name: 'REST APIs', expertise: 'Integration, authentication, error handling' },
      { name: 'Git & GitHub', expertise: 'Version control, collaboration, CI/CD' },
      { name: 'API Integration', expertise: 'Axios, fetch, async operations' },
    ]
  },
  {
    category: 'Expanding Skills',
    icon: Brain,
    description: 'Currently learning and exploring',
    skills: [
      { name: 'Python', expertise: 'Scripting, automation, data processing' },
      { name: 'AI & LLMs', expertise: 'Prompt engineering, model integration, RAG' },
      { name: 'Next.js', expertise: 'Server components, routing, SSR/SSG' },
      { name: 'Node.js', expertise: 'Backend APIs, Express, middleware' },
    ]
  },
]

const tools = [
  { name: 'VS Code', icon: Monitor },
  { name: 'Figma', icon: Palette },
  { name: 'Postman', icon: Globe },
  { name: 'Vercel', icon: Cloud },
  { name: 'Netlify', icon: Server },
  { name: 'npm/yarn', icon: Package },
  { name: 'Chrome DevTools', icon: Wrench },
  { name: 'GitHub Copilot', icon: Zap },
]

export function Skills() {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section id="skills" className="relative min-h-screen bg-black py-24 lg:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[128px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-xs text-white/30 tracking-[0.2em] uppercase">Expertise</span>
            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
            <span className="text-xs text-white/20">02</span>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 items-end">
            <div>
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight">
                Technical
                <br />
                <span className="text-white/20">Capabilities</span>
              </h2>
            </div>
            <p className="text-white/40 text-sm lg:text-base leading-relaxed max-w-md lg:ml-auto">
              Technologies and tools I use to bring ideas to life. 
              Focused on the React ecosystem with growing expertise in AI and backend development.
            </p>
          </div>
        </motion.div>

        {/* Category Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 mb-16 overflow-x-auto pb-4 scrollbar-none"
        >
          {skillCategories.map((category, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveCategory(index)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-3 px-5 py-3 rounded-xl border transition-all duration-300 whitespace-nowrap ${
                activeCategory === index
                  ? 'bg-white/[0.03] border-white/20'
                  : 'bg-transparent border-transparent hover:border-white/[0.08]'
              }`}
            >
              <category.icon 
                size={18} 
                className={activeCategory === index ? 'text-white' : 'text-white/30'} 
              />
              <span className={`text-sm ${
                activeCategory === index ? 'text-white font-medium' : 'text-white/40'
              }`}>
                {category.category}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Category Description */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-10"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/[0.02] border border-white/[0.08] rounded-xl">
                  {(() => {
                    const CategoryIcon = skillCategories[activeCategory].icon
                    return <CategoryIcon size={20} className="text-white/60" />
                  })()}
                </div>
                <div>
                  <h3 className="text-xl font-light text-white">
                    {skillCategories[activeCategory].category}
                  </h3>
                  <p className="text-sm text-white/30 mt-1">
                    {skillCategories[activeCategory].description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {skillCategories[activeCategory].skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group relative"
                >
                  <div className="relative bg-white/[0.01] border border-white/[0.05] rounded-2xl p-6 hover:border-white/[0.1] transition-all duration-500 h-full">
                    {/* Hover gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative">
                      {/* Skill Name */}
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="text-lg font-medium text-white group-hover:text-white transition-colors">
                          {skill.name}
                        </h4>
                        <ArrowRight className="w-4 h-4 text-white/10 group-hover:text-white/30 group-hover:translate-x-1 transition-all duration-300 mt-1" />
                      </div>
                      
                      {/* Expertise Description */}
                      <p className="text-sm text-white/30 leading-relaxed group-hover:text-white/50 transition-colors duration-300">
                        {skill.expertise}
                      </p>

                      {/* Bottom accent line */}
                      <div className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-purple-500/50 to-blue-500/50 group-hover:w-full transition-all duration-700" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Tools & Environment */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-24"
        >
          <div className="flex items-center gap-4 mb-10">
            <div className="p-2 bg-white/[0.02] border border-white/[0.08] rounded-lg">
              <Terminal className="w-4 h-4 text-white/40" />
            </div>
            <h3 className="text-lg font-light text-white/60">
              Tools & Environment
            </h3>
          </div>

          <div className="flex flex-wrap gap-3">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
                className="flex items-center gap-2 px-4 py-2.5 bg-white/[0.01] border border-white/[0.05] rounded-xl hover:border-white/[0.1] transition-all duration-300 cursor-default"
              >
                <tool.icon size={16} className="text-white/40" />
                <span className="text-sm text-white/50">{tool.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Learning Focus */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 p-8 bg-white/[0.01] border border-white/[0.05] rounded-2xl"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-purple-500/10 rounded-xl">
              <Sparkles className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h4 className="text-white font-medium mb-2">Currently Expanding Into</h4>
              <p className="text-white/40 text-sm leading-relaxed max-w-2xl">
                Actively learning Python for AI/ML development, exploring Large Language Models 
                and their practical applications, and diving deeper into full-stack development 
                with Next.js and Node.js. The goal is to bridge frontend expertise with AI capabilities 
                to build intelligent, user-centric products.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}