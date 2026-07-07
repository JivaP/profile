

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { 
  Code2, Brain, Target, Rocket, Sparkles, ArrowRight,
  Monitor, Cpu, Palette, Zap, ChevronDown, Quote,
  Briefcase, GraduationCap, Heart, Lightbulb, ExternalLink
} from 'lucide-react'

export function About() {
  const [activeSection, setActiveSection] = useState('story')
  const [expandedGoal, setExpandedGoal] = useState(null)
  const [hoveredProject, setHoveredProject] = useState(null)
  const containerRef = useRef(null)
  const quoteRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const quoteScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])
  const quoteOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  // Timeline data
const timeline = [
   {
    year: 'December  2025 - Present',
    title: 'Frontend Developer Intern',
    company: 'Pykara Technologies, Chennai',
    description:
      'Develop and maintain scalable web • • applications using React.js, Next.js, Angular, JavaScript, TypeScript, and Material UI. Contribute to the CVRDE Government Project, delivering responsive and secure user interfaces for enterprise level applications. • Design and implement reusable UI components to improve development efficiency and maintainability. • Integrate REST APIs and optimize frontend performance for enhanced user experience.Started my professional career by working on live client projects using React.js and JavaScript. Built responsive web pages, reusable UI components, integrated REST APIs, managed application state, fixed bugs, optimized performance, and learned Git workflow, responsive design, and modern frontend development practices through real-world development.',
    icon: Code2,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    year: 'June 2024 - September 2025 ',
    title: 'Frontend Developer',
    company: 'Webdads2u Private Limited',
    description:
      'Frontend Developer with 1.4 years of experience building scalable and responsive web applications using React.js, Next.js, JavaScript, Material UI, PrimeReact, Bootstrap, and Tailwind CSS. Developed 10+ production websites and admin dashboards, integrated REST APIs, JWT authentication, Razorpay payment gateway, dynamic forms, reusable components, CRM systems, vendor management, booking platforms, and analytics dashboards. Worked on projects including BM Gardenia, Selli E-commerce, CelebsBooking, Disney Interior, Chakravarthy Catering, and other enterprise applications while collaborating closely with UI/UX designers and backend developers.',
    icon: Monitor,
    color: 'from-purple-500 to-pink-500'
  },
 
  {
    year: '2023 - 2024',
    title: 'Frontend Development Learning',
    company: 'Self Learning',
    description:
      'Built a strong foundation in HTML5, CSS3, JavaScript (ES6+), React.js, Git, Responsive Web Design, and modern UI development. Developed multiple portfolio websites, landing pages, and personal projects to strengthen frontend development skills, problem-solving abilities, and component-based architecture.',
    icon: Lightbulb,
    color: 'from-green-500 to-emerald-500'
  }
];

  // Career goals with interactive cards
  const goals = [
    {
      icon: Briefcase,
      title: 'Top MNC Role',
      description: 'Secure a position at a leading tech company and grow within world-class engineering culture',
      color: 'border-purple-500/30 hover:border-purple-500/60',
      bgHover: 'hover:bg-purple-500/5',
      iconColor: 'text-purple-400'
    },
    {
      icon: Code2,
      title: 'Frontend Architect',
      description: 'Master advanced React concepts, performance optimization, and scalable architecture patterns',
      color: 'border-blue-500/30 hover:border-blue-500/60',
      bgHover: 'hover:bg-blue-500/5',
      iconColor: 'text-blue-400'
    },
    {
      icon: Brain,
      title: 'AI Engineering',
      description: 'Transition into AI by building real projects with LLMs, computer vision, and ML models',
      color: 'border-green-500/30 hover:border-green-500/60',
      bgHover: 'hover:bg-green-500/5',
      iconColor: 'text-green-400'
    },
    {
      icon: Rocket,
      title: 'Build Products',
      description: 'Launch AI-powered products that solve real problems and make developers\' lives easier',
      color: 'border-orange-500/30 hover:border-orange-500/60',
      bgHover: 'hover:bg-orange-500/5',
      iconColor: 'text-orange-400'
    },
  ]

  // Projects with hover preview


  return (
    <section ref={containerRef} id="about" className="relative min-h-screen bg-black py-24 lg:py-32 overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600 rounded-full blur-[128px]" />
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
            <span className="text-xs text-white/30 tracking-[0.2em] uppercase">About</span>
            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
            <span className="text-xs text-white/20">01</span>
          </div>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight">
            The Story
            <br />
            <span className="text-white/30">Behind the Code</span>
          </h2>
        </motion.div>

        {/* Introduction Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative"
          >
            <div className="absolute -inset-px bg-gradient-to-r from-purple-500/50 to-transparent rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-white/[0.02] border border-white/[0.08] rounded-2xl p-8 hover:border-purple-500/20 transition-all duration-500">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-500/10 rounded-xl">
                  <Monitor className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white mb-3">Who I Am</h3>
                  <p className="text-white/50 leading-relaxed text-sm">
                    I'm Jeeva P, a Frontend Developer with 2 years of professional experience, 
                    primarily working with React.js. I've built responsive user interfaces for 
                    e-commerce platforms, integrated REST APIs, and shipped polished UIs using 
                    Material UI.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative"
          >
            <div className="absolute -inset-px bg-gradient-to-r from-blue-500/50 to-transparent rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-white/[0.02] border border-white/[0.08] rounded-2xl p-8 hover:border-blue-500/20 transition-all duration-500">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500/10 rounded-xl">
                  <Sparkles className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white mb-3">What Drives Me</h3>
                  <p className="text-white/50 leading-relaxed text-sm">
                    Beyond the day job, I'm actively learning Python, AI, and tools like 
                    Streamlit and OCR. My ambition is to grow into AI Engineering and build 
                    products that make developers' lives easier.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Timeline Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="p-2 bg-white/[0.02] border border-white/[0.08] rounded-lg">
              <GraduationCap className="w-5 h-5 text-white/40" />
            </div>
            <h3 className="text-2xl font-light text-white">Experience Timeline</h3>
          </div>

          <div className="space-y-0">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative pl-12 pb-12 last:pb-0 cursor-default"
              >
                {/* Timeline line */}
                <div className="absolute left-[15px] top-0 bottom-0 w-px bg-white/[0.06] group-hover:bg-white/[0.1] transition-colors duration-500" />
                
                {/* Timeline dot */}
                <div className={`absolute left-0 top-1 w-8 h-8 rounded-full bg-gradient-to-r ${item.color} p-[1px]`}>
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                    <item.icon size={12} className="text-white/60" />
                  </div>
                </div>

                {/* Content */}
                <div className="bg-white/[0.01] border border-white/[0.05] rounded-xl p-6 hover:border-white/[0.1] transition-all duration-500 hover:bg-white/[0.02]">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="text-xs text-white/20 font-mono">{item.year}</span>
                      <h4 className="text-white font-medium mt-1">{item.title}</h4>
                      <p className="text-white/30 text-sm">{item.company}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/10 group-hover:text-white/30 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                  <p className="text-white/40 text-sm mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quote Section with Parallax */}
        <motion.div
          ref={quoteRef}
          style={{ scale: quoteScale, opacity: quoteOpacity }}
          className="relative mb-32 py-20"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-blue-500/5 rounded-3xl" />
          
          {/* Decorative quotes */}
          <Quote className="absolute top-8 left-8 w-12 h-12 text-white/[0.03]" />
          <Quote className="absolute bottom-8 right-8 w-12 h-12 text-white/[0.03] rotate-180" />
          
          <div className="relative text-center px-8">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              <span className="text-white/70">AIMING TO BUILD</span>
              <br />
              <span className="relative inline-block mt-2">
                <span className="relative z-10 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                  AI-POWERED PRODUCTS
                </span>
                <motion.div
                  className="absolute -inset-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-lg blur-xl"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </span>
              <br />
              <span className="text-white/70">THAT BRIDGE DESIGN</span>
              <br />
              <span className="text-white/70">AND INTELLIGENCE</span>
            </h2>
          </div>
        </motion.div>

        {/* Career Goals - Interactive Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="p-2 bg-white/[0.02] border border-white/[0.08] rounded-lg">
              <Target className="w-5 h-5 text-white/40" />
            </div>
            <h3 className="text-2xl font-light text-white">Career Goals</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {goals.map((goal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => setExpandedGoal(index)}
                onMouseLeave={() => setExpandedGoal(null)}
                className={`group relative bg-white/[0.01] border ${goal.color} ${goal.bgHover} rounded-2xl p-6 transition-all duration-500 cursor-default ${
                  expandedGoal === index ? 'scale-105 shadow-2xl' : ''
                }`}
              >
                <goal.icon className={`w-8 h-8 ${goal.iconColor} mb-4 transition-transform duration-300 group-hover:scale-110`} />
                <h4 className="text-white font-medium mb-2">{goal.title}</h4>
                <motion.p
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ 
                    height: expandedGoal === index ? 'auto' : 0,
                    opacity: expandedGoal === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="text-white/40 text-sm leading-relaxed overflow-hidden"
                >
                  {goal.description}
                </motion.p>
                <div className={`text-white/20 text-xs mt-3 transition-opacity duration-300 ${
                  expandedGoal === index ? 'opacity-0' : 'opacity-100'
                }`}>
                  Hover to learn more
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      

        {/* Connect CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-white/[0.02] border border-white/[0.08] rounded-2xl hover:border-purple-500/20 transition-all duration-500 group cursor-pointer"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Heart className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
            <span className="text-white/50 text-sm group-hover:text-white/80 transition-colors">
              Interested in collaborating? Let's connect
            </span>
            <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white/60 group-hover:translate-x-1 transition-all" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}