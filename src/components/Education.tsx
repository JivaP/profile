// import { motion } from 'framer-motion'

// const fadeInUp = {
//   initial: { opacity: 0, y: 40 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, margin: '-100px' },
//   transition: { duration: 0.8, ease: 'easeOut' }
// }

// export function Education() {
//   return (
//     <section id="education" className="section-padding bg-[#0d0d0d]">
//       <div className="max-w-7xl mx-auto">
//         {/* Section Title */}
//         <motion.div {...fadeInUp} className="mb-16">
//           <span className="text-sm text-gray-500 tracking-widest uppercase">Background</span>
//           <div className="w-6 h-px bg-gray-600 mt-2" />
//         </motion.div>

//         <motion.h2
//           {...fadeInUp}
//           className="font-display text-[10vw] lg:text-section leading-none tracking-tight mb-16 lg:mb-24"
//         >
//           EDUCATION
//         </motion.h2>

//         {/* Education Items */}
//         <div className="space-y-16 lg:space-y-24">
//           {/* Degree */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24">
//             <motion.div {...fadeInUp}>
//               <div className="w-full h-64 bg-gray-900 flex items-center justify-center">
//                 <span className="text-gray-600 text-sm tracking-widest uppercase">Education Image</span>
//               </div>
//               <p className="mt-4 text-xs text-gray-500 tracking-widest uppercase">
//                 UNIVERSITY / COLLEGE
//               </p>
//             </motion.div>

//             <motion.div
//               {...fadeInUp}
//               transition={{ ...fadeInUp.transition, delay: 0.2 }}
//               className="flex items-center"
//             >
//               <div>
//                 <h3 className="text-xl lg:text-2xl font-light text-white mb-4">
//                   Bachelor's Degree
//                 </h3>
//                 <p className="text-gray-400 leading-relaxed mb-4 text-sm lg:text-base">
//                   Completed my undergraduate studies with a focus on computer science 
//                   and software development, laying the foundation for my career in frontend engineering.
//                 </p>
//                 <p className="text-sm text-gray-500">Graduated</p>
//               </div>
//             </motion.div>
//           </div>

//           {/* Frontend Training */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24">
//             <motion.div
//               {...fadeInUp}
//               className="flex items-center lg:order-2"
//             >
//               <div>
//                 <h3 className="text-xl lg:text-2xl font-light text-white mb-4">
//                   Frontend Development Training
//                 </h3>
//                 <p className="text-gray-400 leading-relaxed mb-4 text-sm lg:text-base">
//                   Intensive professional training at Besant Technologies focused on 
//                   modern frontend development — React.js, JavaScript, HTML5, CSS3, and 
//                   real-world project building.
//                 </p>
//                 <p className="text-sm text-gray-500">2022</p>
//               </div>
//             </motion.div>

//             <motion.div
//               {...fadeInUp}
//               transition={{ ...fadeInUp.transition, delay: 0.2 }}
//               className="lg:order-1"
//             >
//               <div className="w-full h-64 bg-gray-900 flex items-center justify-center">
//                 <span className="text-gray-600 text-sm tracking-widest uppercase">Training Center</span>
//               </div>
//               <p className="mt-4 text-xs text-gray-500 tracking-widest uppercase">
//                 BESANT TECHNOLOGIES
//               </p>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }


import { motion } from 'framer-motion'
import { 
  GraduationCap, BookOpen, Award, Calendar, 
  MapPin, ArrowRight, School, Building2,
  Laptop, Code2, Database, Globe
} from 'lucide-react'

const education = [
  {
    type: 'Degree',
    icon: GraduationCap,
    title: 'Bachelor of Computer Application',
    subtitle: 'BCA',
    institution: 'Nazareth College Of Arts And Science',
    location: 'Chennai',
    period: '2020 - 2023',
    description: 'Completed undergraduate studies with focus on computer science fundamentals, software development, and programming concepts.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    type: 'School',
    icon: School,
    title: 'Higher Secondary Certificate',
    subtitle: 'HSC',
    institution: 'St. Joseph\'s Matriculation Higher Secondary School',
    location: 'Chennai',
    period: '2019 - 2020',
    description: 'Completed higher secondary education with strong foundation in mathematics and computer science.',
    color: 'from-blue-500 to-cyan-500',
  },
]

const certifications = [
  {
    icon: Code2,
    title: 'Frontend Development (React.js)',
    institution: 'Besant Technologies',
    period: '2022',
    description: 'Professional training in modern frontend development with React.js, JavaScript, HTML5, CSS3, and real-world projects.',
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design'],
    color: 'border-purple-500/20 hover:border-purple-500/40',
  },
  {
    icon: Database,
    title: 'Python Full Stack Development',
    institution: 'Besant Technologies',
    period: '2023',
    description: 'Comprehensive certification covering Python programming, FastAPI, REST API development, MongoDB, SQL, and backend development.',
    skills: ['Python', 'FastAPI', 'REST APIs', 'MongoDB', 'SQL', 'Backend Development'],
    color: 'border-green-500/20 hover:border-green-500/40',
  },
]

export function Education() {
  return (
    <section id="education" className="relative min-h-screen bg-black py-24 lg:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[128px]" />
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
            <span className="text-xs text-white/30 tracking-[0.2em] uppercase">Background</span>
            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
            <span className="text-xs text-white/20">03</span>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 items-end">
            <div>
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight">
                Education
                <span className="text-white/20"> &</span>
                <br />
                <span className="text-white/20">Certifications</span>
              </h2>
            </div>
            <p className="text-white/40 text-sm lg:text-base leading-relaxed max-w-md lg:ml-auto">
              Academic background and professional certifications that shaped my 
              journey as a developer.
            </p>
          </div>
        </motion.div>

        {/* Education Timeline */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-12"
          >
            <div className="p-2 bg-white/[0.02] border border-white/[0.08] rounded-lg">
              <GraduationCap className="w-4 h-4 text-white/40" />
            </div>
            <h3 className="text-lg font-light text-white/60">Academic Journey</h3>
          </motion.div>

          <div className="space-y-0">
            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative pl-16 pb-16 last:pb-0"
              >
                {/* Timeline line */}
                <div className="absolute left-[19px] top-0 bottom-0 w-px bg-white/[0.06] group-hover:bg-white/[0.1] transition-colors duration-500" />
                
                {/* Timeline dot */}
                <div className={`absolute left-0 top-0 w-10 h-10 rounded-full bg-gradient-to-r ${item.color} p-[1px]`}>
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                    <item.icon size={14} className="text-white/60" />
                  </div>
                </div>

                {/* Content Card */}
                <div className="bg-white/[0.01] border border-white/[0.05] rounded-2xl p-6 hover:border-white/[0.1] transition-all duration-500">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-xs text-white/20 font-mono px-2 py-0.5 bg-white/[0.02] border border-white/[0.05] rounded">
                          {item.type}
                        </span>
                        <span className="text-xs text-white/30">{item.subtitle}</span>
                      </div>
                      <h4 className="text-xl font-medium text-white mt-2">
                        {item.title}
                      </h4>
                    </div>
                    <div className="flex items-center gap-2 text-white/30 text-sm">
                      <Calendar size={14} />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-white/20 text-sm mb-3">
                    <Building2 size={14} />
                    <span>{item.institution}</span>
                    <span className="text-white/10">•</span>
                    <MapPin size={14} />
                    <span>{item.location}</span>
                  </div>

                  <p className="text-white/40 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="p-2 bg-white/[0.02] border border-white/[0.08] rounded-lg">
              <Award className="w-4 h-4 text-white/40" />
            </div>
            <h3 className="text-lg font-light text-white/60">Professional Certifications</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative bg-white/[0.01] border ${cert.color} rounded-2xl p-8 transition-all duration-500`}
              >
                {/* Top section */}
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 bg-white/[0.02] border border-white/[0.08] rounded-xl">
                    <cert.icon size={20} className="text-white/60 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex items-center gap-2 text-white/20 text-sm">
                    <Calendar size={14} />
                    <span>{cert.period}</span>
                  </div>
                </div>

                {/* Content */}
                <h4 className="text-lg font-medium text-white mb-2 group-hover:text-white transition-colors">
                  {cert.title}
                </h4>
                <div className="flex items-center gap-2 text-white/30 text-sm mb-4">
                  <Building2 size={14} />
                  <span>{cert.institution}</span>
                </div>
                <p className="text-white/40 text-sm leading-relaxed mb-6">
                  {cert.description}
                </p>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-white/[0.02] border border-white/[0.05] rounded-lg text-xs text-white/40 group-hover:text-white/60 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Bottom gradient line */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Learning Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-24 p-8 bg-white/[0.01] border border-white/[0.05] rounded-2xl"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <BookOpen className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h4 className="text-white font-medium mb-2">Continuous Learning</h4>
              <p className="text-white/40 text-sm leading-relaxed max-w-2xl">
                Beyond formal education, I believe in continuous self-improvement. I regularly 
                explore new technologies, contribute to projects, and stay updated with industry 
                trends. Currently focused on expanding into AI engineering while strengthening 
                my frontend architecture skills.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}