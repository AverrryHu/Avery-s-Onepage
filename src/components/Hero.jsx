import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  GraduationCap,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  MessageCircle
} from 'lucide-react'
import Card3D from './Card3D'

const personalInfo = {
  name: '胡史喆',
  englishName: 'Avery',
  title: 'AI Product Manager',
  location: 'Shanghai, China',
  phone: '+86 180-6927-1081',
  email: 'u3598487@connect.hku.hk',
  xiaohongshu: 'Avery胡',
}

const skills = [
  'Product Management', 'AI/ML', 'Data Analysis', 'Blockchain',
  'React', 'Solidity', 'UI/UX Design', 'User Research',
]

const education = [
  {
    school: 'Hong Kong University',
    degree: 'MSc in Innovative Design and Technology',
    period: '2022.09 - 2024.07',
    courses: ['Machine Learning', 'Data Mining', 'Cybersecurity', 'Blockchain', 'Game Theory'],
  },
  {
    school: 'Beihang University',
    degree: 'BEng in Communication Engineering',
    period: '2018.09 - 2022.06',
    courses: ['Signal & Systems', 'Embedded Systems', 'Image Processing', 'Probability'],
  },
]

const experience = [
  {
    company: 'ByteDance',
    role: 'Commercial Product Manager (Intern)',
    period: '2023.06 - 2024.02',
    description: 'Built NPS satisfaction system for Douyin commercial services',
  },
  {
    company: 'Kuaishou',
    role: 'Search Ads PM (Intern)',
    period: '2023.03 - 2023.06',
    description: 'Optimized search ad display formats for Kuaishou App',
  },
  {
    company: 'NetEase',
    role: 'K12 Product Manager (Intern)',
    period: '2022.07 - 2022.12',
    description: 'Product iteration for Youdao AI Learning App',
  },
]

function SectionTitle({ icon: Icon, title, delay }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      className="flex items-center gap-3 mb-8"
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      <div className="p-2 rounded-lg bg-neon-cyan/20">
        <Icon className="w-6 h-6 text-neon-cyan" />
      </div>
      <h2 className="text-3xl font-bold text-white">{title}</h2>
    </motion.div>
  )
}

function GlassCard({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      <Card3D className={`glass-card p-6 ${className}`}>
        {children}
      </Card3D>
    </motion.div>
  )
}

function SkillTag({ children, delay }) {
  return (
    <motion.span
      className="px-3 py-1 text-sm rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-gray-300"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      viewport={{ once: true }}
    >
      {children}
    </motion.span>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          ref={ref}
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Avatar */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <div className="relative inline-block">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-neon-cyan/30 shadow-lg shadow-neon-cyan/20">
                <img
                  src="/my-photo.jpg"
                  alt="Avery"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 rounded-full ring-2 ring-neon-cyan/50 animate-pulse" />
            </div>
          </motion.div>

          <motion.div
            className="inline-block mb-4 px-4 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan text-sm"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            AI Product Manager
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-bold mb-4">
            <span className="text-gradient">{personalInfo.name}</span>
          </h1>
          <p className="text-2xl md:text-3xl text-gray-400 mb-8">
            {personalInfo.englishName} — {personalInfo.title}
          </p>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <motion.a
              href={`tel:${personalInfo.phone}`}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">{personalInfo.phone}</span>
            </motion.a>
            <motion.a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm">{personalInfo.email}</span>
            </motion.a>
            <motion.div
              className="flex items-center gap-2 text-gray-400"
              whileHover={{ scale: 1.05 }}
            >
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{personalInfo.location}</span>
            </motion.div>
            <motion.div
              className="flex items-center gap-2 text-gray-400"
              whileHover={{ scale: 1.05 }}
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">{personalInfo.xiaohongshu}</span>
            </motion.div>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap justify-center gap-2">
            {skills.map((skill, index) => (
              <SkillTag key={skill} delay={0.1 * index}>
                {skill}
              </SkillTag>
            ))}
          </div>
        </motion.div>

        {/* Education Section */}
        <div className="mb-20">
          <SectionTitle icon={GraduationCap} title="Education" delay={0.1} />

          <div className="space-y-6">
            {education.map((edu, index) => (
              <GlassCard key={edu.school} className="neon-border" delay={0.2 + index * 0.1}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{edu.school}</h3>
                    <p className="text-neon-cyan">{edu.degree}</p>
                  </div>
                  <span className="text-sm text-gray-500 mt-2 md:mt-0">{edu.period}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {edu.courses.map((course) => (
                    <span
                      key={course}
                      className="px-2 py-0.5 text-xs rounded bg-white/5 text-gray-400"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Experience Section */}
        <div className="mb-20">
          <SectionTitle icon={Briefcase} title="Work Experience" delay={0.3} />

          <div className="space-y-6">
            {experience.map((exp, index) => (
              <GlassCard key={exp.company} className="neon-border breathing-glow" delay={0.4 + index * 0.1}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{exp.company}</h3>
                    <p className="text-neon-cyan">{exp.role}</p>
                  </div>
                  <span className="text-sm text-gray-500 mt-2 md:mt-0">{exp.period}</span>
                </div>
                <p className="text-gray-400">{exp.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
