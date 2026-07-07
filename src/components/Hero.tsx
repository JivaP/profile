

import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { 
  Github, Linkedin, Twitter, Mail, ExternalLink,
  Code2, Palette, Zap, Sparkles, ChevronRight, 
  Play, Pause, Copy, Check, Terminal, Download,
  MessageSquare, ThumbsUp, Share2, Eye, Send,
  Monitor, Smartphone, Database, Globe,
  Instagram
} from 'lucide-react'
import { Link } from 'react-router-dom'

export function Hero() {
  const containerRef = useRef(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [activeTab, setActiveTab] = useState('about')
  const [copied, setCopied] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showTerminal, setShowTerminal] = useState(false)
  const [terminalInput, setTerminalInput] = useState('')
  const [terminalOutput, setTerminalOutput] = useState([])
  const [liked, setLiked] = useState(false)
  const [viewCount, setViewCount] = useState(0)
  const [hoveredSkill, setHoveredSkill] = useState(null)
  
  const cursorX = useSpring(0, { damping: 25, stiffness: 150 })
  const cursorY = useSpring(0, { damping: 25, stiffness: 150 })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [0, 10])

  useEffect(() => {
    setIsLoaded(true)
    const handleMouseMove = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove)
    
    const views = Math.floor(Math.random() * 1000) + 500
    setViewCount(views)
    
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('jeeva01424@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleTerminalCommand = (e) => {
    if (e.key === 'Enter') {
      const command = terminalInput.toLowerCase().trim()
      let output = ''
      
      switch(command) {
        case 'help':
          output = 'Available commands: about, skills, projects, contact, clear, fun'
          break
        case 'about':
          output = '👨‍💻 Jeeva P - Frontend Developer | 2+ years experience | Building beautiful web experiences'
          break
        case 'skills':
          output = '⚡ React.js, Next.js, TypeScript, Tailwind CSS, Node.js, MongoDB, GraphQL, Git'
          break
        case 'projects':
          output = '🚀 24+ projects | E-commerce, SaaS, AI Dashboards, Portfolio Sites'
          break
        case 'contact':
          output = '📧 jeeva01424@gmail.com | 🐙 https://github.com/JivaP | 💼 https://in.linkedin.com/in/jeeva-p-971958290'
          break
        case 'fun':
          output = '🎮 I love building things that live on the internet. When not coding, you\'ll find me exploring new tech!'
          break
        case 'clear':
          setTerminalOutput([])
          setTerminalInput('')
          return
        default:
          output = `❌ Command not found: ${command}. Type 'help' for available commands.`
      }
      
      setTerminalOutput(prev => [...prev, { type: 'input', text: `visitor@portfolio:~$ ${command}` }, { type: 'output', text: output }])
      setTerminalInput('')
    }
  }

  const tabs = [
    { id: 'about', label: 'About Me', icon: Code2 },
    { id: 'skills', label: 'Skills', icon: Zap },
    { id: 'projects', label: 'Projects', icon: Palette },
    { id: 'contact', label: 'Contact', icon: MessageSquare },
  ]

  // Enhanced skills with icons and categories
  const skillCategories = [
    {
      category: 'Frontend',
      icon: Monitor,
      skills: [
        { name: 'React.js', level: 95, color: '#61DAFB' },
        { name: 'Next.js', level: 88, color: '#FFFFFF' },
        { name: 'TypeScript', level: 90, color: '#3178C6' },
      ]
    },
    {
      category: 'Styling',
      icon: Palette,
      skills: [
        { name: 'Tailwind CSS', level: 95, color: '#06B6D4' },
        { name: 'CSS/SASS', level: 92, color: '#CC6699' },
        { name: 'Framer Motion', level: 85, color: '#FF0055' },
      ]
    },
    {
      category: 'Backend',
      icon: Database,
      skills: [
        { name: 'Node.js', level: 82, color: '#339933' },
        { name: 'MongoDB', level: 78, color: '#47A248' },
        { name: 'GraphQL', level: 75, color: '#E10098' },
      ]
    },
    {
      category: 'Tools',
      icon: Globe,
      skills: [
        { name: 'Git/GitHub', level: 90, color: '#F05032' },
        { name: 'VS Code', level: 95, color: '#007ACC' },
        { name: 'Figma', level: 80, color: '#F24E1E' },
      ]
    },
  ]

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="h-full w-full" style={{
          backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
      </div>

      {/* Subtle Gradient Orbs */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 -left-40 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[128px]" />
      </div>

      <motion.div 
        style={{ opacity, scale, rotateX, perspective: 1000 }}
        className="relative z-10 min-h-screen flex items-center"
      >
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 ">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left Column */}
            <div className="space-y-8">
              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-4 flex-wrap"
              >
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                  <div className="relative flex h-2.5 w-2.5">
                    <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <div className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                  </div>
                  <span className="text-sm text-white/60">Available for projects</span>
                </div>
              </motion.div>

              {/* Main Heading - Now more visible */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <motion.span
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-3xl"
                    >
                      👋
                    </motion.span>
                    <span className="text-lg text-white/50 font-light">Hello, I'm</span>
                  </div>
                  
                  {/* Name with clear visibility */}
                  <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter">
                    <span className="block text-white hover:text-purple-400 transition-colors duration-300 cursor-default">
                      JEEVA  P
                    </span>
                   
                  </h1>
                  
                  {/* Role with better styling */}
                  <div className="flex items-center gap-3 mt-6">
                    <div className="h-px w-12 bg-gradient-to-r from-purple-500 to-transparent" />
                    <h2 className="text-xl sm:text-2xl font-light text-white/60 tracking-wide">
                      Frontend Developer
                    </h2>
                  </div>
                </motion.div>

                {/* Quick description */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-base text-white/40 max-w-md leading-relaxed"
                >
                  Crafting exceptional digital experiences with modern web technologies. 
                  Focused on performance, accessibility, and stunning visuals.
                </motion.p>
              </div>
  {/* CTA Button */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full group relative px-6 py-4 bg-white text-black font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
              >
                <span className="relative z-10 flex items-center justify-center gap-2 text-sm">
                  Start a Project
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              </motion.button>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Projects', value: '50+' },
                  { label: 'Experience', value: '2Y+' },
                  { label: 'Clients', value: '30+' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 + i * 0.1 }}
                    className="text-center p-4 bg-white/[0.02] border border-white/[0.05] rounded-xl"
                  >
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-xs text-white/30">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            
            </div>

            {/* Right Column - Terminal & Code Preview */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="space-y-6"
            >
              {/* Interactive Terminal */}
              <div className="relative">
                <motion.button
                  onClick={() => setShowTerminal(!showTerminal)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full flex items-center justify-between p-4 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white/70 hover:text-white hover:border-purple-500/20 transition-all duration-300 group"
                >
                  <span className="flex items-center gap-3">
                    <Terminal size={18} className="text-purple-400" />
                    <span className="text-sm font-medium">
                      {showTerminal ? 'Close Terminal' : 'Interactive Terminal — Try it!'}
                    </span>
                  </span>
                  <motion.span
                    animate={{ rotate: showTerminal ? 90 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronRight size={18} className="text-white/30 group-hover:text-white/60" />
                  </motion.span>
                </motion.button>

                <AnimatePresence>
                  {showTerminal && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -10, height: 0 }}
                      className="mt-4 bg-black/90 backdrop-blur-xl border border-white/[0.08] rounded-xl overflow-hidden"
                    >
                      <div className="flex items-center gap-2 px-4 py-2.5 bg-white/[0.02] border-b border-white/[0.05]">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                        <span className="text-[10px] text-white/20 ml-2 font-mono">terminal — type 'help'</span>
                      </div>
                      <div className="p-4 h-64 overflow-y-auto font-mono text-sm">
                        <div className="text-white/30 mb-3 text-xs">
                          Welcome! Type <span className="text-purple-400">help</span> to get started.
                        </div>
                        {terminalOutput.map((line, i) => (
                          <div key={i} className={line.type === 'input' ? 'text-purple-400/80 mt-2 text-xs' : 'text-white/50 mb-1 text-xs'}>
                            {line.text}
                          </div>
                        ))}
                        <div className="flex items-center mt-2">
                          <span className="text-purple-400/60 text-xs mr-2">❯</span>
                          <input
                            type="text"
                            value={terminalInput}
                            onChange={(e) => setTerminalInput(e.target.value)}
                            onKeyDown={handleTerminalCommand}
                            className="flex-1 bg-transparent outline-none text-white/70 text-xs"
                            placeholder="type a command..."
                            autoFocus
                            spellCheck={false}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Interactive Tab System */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white/[0.02] backdrop-blur-xl border border-white/[0.08] rounded-2xl overflow-hidden"
              >
                {/* Tab Navigation */}
                <div className="flex border-b border-white/[0.08] overflow-x-auto">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium transition-all duration-300 relative whitespace-nowrap ${
                        activeTab === tab.id
                          ? 'text-white'
                          : 'text-white/30 hover:text-white/60'
                      }`}
                    >
                      <tab.icon size={16} />
                      {tab.label}
                      {activeTab === tab.id && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500"
                        />
                      )}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="p-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {activeTab === 'about' && (
                        <div className="space-y-4">
                          <p className="text-white/50 leading-relaxed text-sm">
                            Frontend Developer with 2+ years of experience crafting 
                            beautiful, performant web applications. I specialize in 
                            React ecosystem and modern JavaScript. Passionate about 
                            creating seamless user experiences.
                          </p>
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={handleCopyEmail}
                              className="flex items-center gap-2 px-4 py-2 bg-white/[0.03] border border-white/[0.08] rounded-lg text-white/60 text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                            >
                              {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                              {copied ? 'Copied!' : 'Copy Email'}
                            </button>
                            <a 
                              href="/resume.pdf" 
                              download
                              className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-lg text-purple-300 text-sm hover:bg-purple-500/20 transition-all duration-300"
                            >
                              <Download size={14} />
                              Download CV
                            </a>
                          </div>
                        </div>
                      )}

                      {activeTab === 'skills' && (
                        <div className="space-y-6">
                          {/* Skill Categories Grid */}
                          <div className="grid grid-cols-2 gap-3">
                            {skillCategories.map((category) => (
                              <motion.div
                                key={category.category}
                                whileHover={{ scale: 1.02 }}
                                className="p-3 bg-white/[0.02] border border-white/[0.05] rounded-xl hover:border-purple-500/20 transition-all duration-300 cursor-default"
                              >
                                <div className="flex items-center gap-2 mb-3">
                                  <category.icon size={14} className="text-purple-400" />
                                  <span className="text-xs font-medium text-white/50 uppercase tracking-wider">
                                    {category.category}
                                  </span>
                                </div>
                                <div className="space-y-2.5">
                                  {category.skills.map((skill) => (
                                    <div 
                                      key={skill.name}
                                      onMouseEnter={() => setHoveredSkill(skill.name)}
                                      onMouseLeave={() => setHoveredSkill(null)}
                                      className="space-y-1 group cursor-default"
                                    >
                                      <div className="flex justify-between items-center">
                                        <span className={`text-xs transition-colors duration-300 ${
                                          hoveredSkill === skill.name ? 'text-white' : 'text-white/40'
                                        }`}>
                                          {skill.name}
                                        </span>
                                        <span className={`text-[10px] transition-all duration-300 ${
                                          hoveredSkill === skill.name ? 'text-purple-400 opacity-100' : 'text-white/20 opacity-0'
                                        }`}>
                                          {skill.level}%
                                        </span>
                                      </div>
                                      <div className="h-1 bg-white/[0.03] rounded-full overflow-hidden">
                                        <motion.div
                                          initial={{ width: 0 }}
                                          whileInView={{ width: `${skill.level}%` }}
                                          viewport={{ once: true }}
                                          transition={{ duration: 1.5, ease: "easeOut" }}
                                          className="h-full rounded-full transition-all duration-300"
                                          style={{ 
                                            backgroundColor: hoveredSkill === skill.name ? skill.color : 'rgba(139, 92, 246, 0.5)',
                                            boxShadow: hoveredSkill === skill.name ? `0 0 10px ${skill.color}40` : 'none'
                                          }}
                                        />
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            ))}
                          </div>

                          {/* Tech Stack Pills */}
                          <div className="flex flex-wrap gap-2">
                            {['React', 'Next.js', 'TypeScript', 'Tailwind', 'Node.js', 'MongoDB', 'GraphQL', 'Git'].map((tech) => (
                              <motion.span
                                key={tech}
                                whileHover={{ scale: 1.05, backgroundColor: 'rgba(139, 92, 246, 0.2)' }}
                                className="px-3 py-1.5 bg-white/[0.02] border border-white/[0.08] rounded-lg text-xs text-white/40 hover:text-purple-300 hover:border-purple-500/30 transition-all duration-300 cursor-default"
                              >
                                {tech}
                              </motion.span>
                            ))}
                          </div>
                        </div>
                      )}

                      {activeTab === 'projects' && (
                        <div className="space-y-3">

                          
                          {[
  {
    name: "Disney Interior",
    tech: "Next.js • React.js • Material UI • Framer Motion",
    desc: "Developed a premium luxury interior website featuring responsive layouts, elegant UI components, smooth animations, service pages, reusable components, and optimized performance for an enhanced user experience.",
    link: "https://disneyinterior.in",
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    name: "Chakravarthy Catering",
    tech: "React.js • Material UI • REST API",
    desc: "Built a responsive catering website with modern UI, dynamic menu sections, service pages, inquiry forms, reusable components, API integration, and mobile-first responsive design.",
    link: "https://www.chakaravarthycatering.com",
    color: "from-orange-500/20 to-red-500/20"
  },
  {
    name: "CRM Management System",
    tech: "React.js • Material UI • REST API • JWT",
    desc: "Developed an internal CRM application with lead management, customer management, follow-up tracking, quotations, dashboards, authentication, role-based access, and reusable UI components.",
    link: "#",
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    name: "celeb india vision",
    tech: "Next.js • React.js • Material UI • Framer Motion",
    desc: "Created responsive landing pages, animated sections, reusable components, service modules, parallax effects, and modern UI/UX for a celebrity booking platform.",
    link: "https://celebindiavision.com",
    color: "from-green-500/20 to-emerald-500/20"
  }
].map((project, i) => (
                            <motion.div
                              key={i}
                              whileHover={{ x: 5, backgroundColor: 'rgba(255,255,255,0.03)' }}
                              className="flex items-center justify-between p-4 bg-white/[0.01] rounded-xl border border-white/[0.05] hover:border-purple-500/20 transition-all duration-300 cursor-pointer group"
                            >
                              <Link to={project.link} target='_blank'>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                                    {project.name}
                                  </span>
                                  <ExternalLink size={12} className="text-white/10 group-hover:text-purple-400 transition-colors" />
                                </div>
                                <div className="text-xs text-white/30">{project.tech}</div>
                              </div></Link>
                              <motion.div 
                                className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.color}`}
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                              />
                            </motion.div>
                          ))}
                        </div>
                      )}

                      {activeTab === 'contact' && (
                        <div className="space-y-2">
                          <motion.a
                            href="mailto:jeeva01424@gmail.com"
                            whileHover={{ x: 5, backgroundColor: 'rgba(255,255,255,0.03)' }}
                            className="flex items-center gap-3 p-3 bg-white/[0.01] rounded-xl border border-white/[0.05] hover:border-purple-500/20 transition-all duration-300 group"
                          >
                            <Mail size={16} className="text-white/30 group-hover:text-purple-400 transition-colors" />
                            <span className="text-sm text-white/50 group-hover:text-white/80 transition-colors flex-1">
                              jeeva01424@gmail.com
                            </span>
                            <Send size={12} className="text-white/10 group-hover:text-purple-400 transition-colors" />
                          </motion.a>
                          
                          {[
                            { icon: Github, label: 'GitHub', href: 'https://github.com/JivaP' },
                            { icon: Linkedin, label: 'LinkedIn', href: 'https://in.linkedin.com/in/jeeva-p-971958290' },
                            { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/jee.ee._' },
                          ].map((social, i) => (
                            <motion.a
                              key={i}
                              href={social.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ x: 5, backgroundColor: 'rgba(255,255,255,0.03)' }}
                              className="flex items-center gap-3 p-3 bg-white/[0.01] rounded-xl border border-white/[0.05] hover:border-purple-500/20 transition-all duration-300 group"
                            >
                              <social.icon size={16} className="text-white/30 group-hover:text-purple-400 transition-colors" />
                              <span className="text-sm text-white/50 group-hover:text-white/80 transition-colors">
                                {social.label}
                              </span>
                            </motion.a>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}