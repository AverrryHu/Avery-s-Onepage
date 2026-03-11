import { motion, useScroll, useTransform } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { Mail, Phone, MapPin, MessageCircle, Route, Folder, BookOpen, ArrowUp } from 'lucide-react'
import Card3D from './Card3D'
import { useLanguage } from './LanguageContext'

// Glitch characters - defined outside component
const glitchChars = ['!', '@', '#', '$', '%', '&', '*', '?', '~', '`', '▌', '█', '▼']

// Glitch letter component
function GlitchLetter({ char, delay }) {
  const [isGlitching, setIsGlitching] = useState(false)
  const [glitchChar, setGlitchChar] = useState('')
  const timeoutRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    const scheduleGlitch = () => {
      // Random interval between 4-10 seconds
      const randomInterval = 5000 + Math.random() * 7000

      timeoutRef.current = setTimeout(() => {
        setIsGlitching(true)
        // Glitch lasts, change char multiple times
        let glitchCount = 0
        intervalRef.current = setInterval(() => {
          setGlitchChar(glitchChars[Math.floor(Math.random() * glitchChars.length)])
          glitchCount++
          if (glitchCount > 3) {
            clearInterval(intervalRef.current)
            setGlitchChar('')
            setIsGlitching(false)
            // Schedule next glitch
            scheduleGlitch()
          }
        }, 50)
      }, randomInterval)
    }

    // Start after initial delay
    const initialDelay = setTimeout(() => {
      scheduleGlitch()
    }, delay + Math.random() * 2000)

    return () => {
      clearTimeout(initialDelay)
      clearTimeout(timeoutRef.current)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [delay])

  return (
    <span
      className="inline-block relative"
      style={{
        color: isGlitching ? 'transparent' : undefined,
        textShadow: isGlitching
          ? '-2px 0 #ff00ff, 2px 0 #00ffff, -1px 0 #ff0000, 1px 0 #00ff00'
          : undefined,
      }}
    >
      {isGlitching ? glitchChar : char}
    </span>
  )
}

const personalInfo = {
  name: '胡史喆',
  englishName: 'Avery',
  location: 'Shanghai, China',
  phone: '+86 180-6927-1081',
  email: 'u3598487@connect.hku.hk',
  xiaohongshu: 'xhs: Avery胡',
}

const timelineItems = [
  // Education (left side) - oldest first
  {
    type: 'education',
    school: 'Beihang University',
    schoolZh: '北京航空航天大学',
    degree: 'BEng in Communication Engineering',
    degreeZh: '通信工程 学士',
    period: '2018.09 - 2022.06',
    periodZh: '2018.09 - 2022.06',
    courses: ['Signal & Systems', 'Embedded Systems', 'Image Processing', 'Probability'],
    coursesZh: ['信号与系统', '嵌入式系统', '图像处理', '概率论'],
    side: 'left',
    logo: '✈️',
    logoImg: '/Beihang_University_Logo.svg',
  },
  {
    type: 'work',
    company: 'Kuaishou',
    companyZh: '快手',
    role: 'Search Ads PM (Intern)',
    roleZh: '搜索广告产品经理',
    period: '2023.XX - 2023.XX',
    periodZh: '2023.XX - 2023.XX',
    description: 'Optimized search ad display formats for Kuaishou App',
    descriptionZh: '优化快手App搜索广告展示形式',
    side: 'right',
    logo: '⚡',
    logoImg: '/kuaishou-logo.png',
  },
  {
    type: 'work',
    company: 'ByteDance',
    companyZh: '字节跳动',
    role: 'Commercial PM (Intern)',
    roleZh: '商业产品经理',
    period: '2023.XX - 2024.XX',
    periodZh: '2023.XX - 2024.XX',
    description: 'Built NPS satisfaction system for Douyin commercial services',
    descriptionZh: '为抖音商业服务搭建 NPS 满意度系统',
    side: 'right',
    logo: '🎵',
    logoImg: '/bytedancelogo.png',
  },
  // Education (left side)
  {
    type: 'education',
    school: 'Hong Kong University',
    schoolZh: '香港大学',
    degree: 'MSc in Innovative Design and Technology',
    degreeZh: '创新设计与技术 硕士',
    period: '2022.09 - 2024.07',
    periodZh: '2022.09 - 2024.07',
    courses: ['Machine Learning', 'Data Mining', 'Cybersecurity', 'Blockchain', 'Game Theory'],
    coursesZh: ['机器学习', '数据挖掘', '网络安全', '区块链', '博弈论'],
    side: 'left',
    logo: '🏛️',
    logoImg: '/HKUlogo.png',
  },
  // Work Experience (right side) - newest
  {
    type: 'work',
    company: 'Alibaba International',
    companyZh: '阿里国际',
    role: 'AI Data Product Manager',
    roleZh: 'AI数据产品经理',
    period: '2024.XX - 2025.XX',
    periodZh: '2024.XX - 2025.XX',
    description: 'Driving AI data product initiatives for international markets',
    descriptionZh: '推动AI数据产品在国际市场的应用',
    side: 'right',
    logo: '🛒',
    logoImg: '/alibabalogo.png',
  },
  {
    type: 'work',
    company: 'Shanghai AI Company',
    companyZh: '上海某AI公司',
    role: 'AI Platform Product Manager',
    roleZh: 'AI平台产品经理',
    period: '2025.XX - 2026.XX',
    periodZh: '2025.XX - 2026.XX',
    description: 'Leading AI platform product development and strategy',
    descriptionZh: '负责AI平台产品开发与战略规划',
    side: 'right',
    logo: '🤖',
    logoImg: '/AI-company-logo.svg',
  },
]

export default function HomePage() {
  const { language, t } = useLanguage()
  const [displayText, setDisplayText] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const [phraseIndex, setPhraseIndex] = useState(0)

  const { scrollY } = useScroll()
  const textY = useTransform(scrollY, [0, 500], [0, 100])
  const imageY = useTransform(scrollY, [0, 500], [0, 200])

  const locationText = language === 'en' ? personalInfo.location : '中国上海'

  // Cycling phrases for typewriter effect
  const phrases = language === 'en'
    ? ['AI products.', 'user experiences.', 'things that matter.']
    : ['AI产品', '用户体验', '有意义的事情']
  const prefix = language === 'en' ? 'I build ' : '我在创造 '

  // Typewriter logic using useRef for timers
  const timerRef = useRef(null)

  // Clear timer
  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }

  // Reset when language changes
  useEffect(() => {
    clearTimer()
    setDisplayText('')
    setPhraseIndex(0)
    setIsTyping(true)

    // Start typing first phrase after a short delay
    timerRef.current = setTimeout(() => {
      setIsTyping(true)
    }, 500)

    return clearTimer
  }, [language])

  // Typewriter effect
  useEffect(() => {
    clearTimer()
    const currentPhrase = phrases[phraseIndex]

    if (isTyping && displayText.length < currentPhrase.length) {
      // Continue typing
      timerRef.current = setTimeout(() => {
        setDisplayText(currentPhrase.slice(0, displayText.length + 1))
      }, 60)
    } else if (displayText === currentPhrase && isTyping) {
      // Finished typing, wait 1s then stop typing
      timerRef.current = setTimeout(() => {
        setIsTyping(false)
      }, 1000)
    } else if (!isTyping && displayText === currentPhrase) {
      // Wait 300ms then switch to next phrase
      timerRef.current = setTimeout(() => {
        setDisplayText('')
        setPhraseIndex((prev) => (prev + 1) % phrases.length)
        setIsTyping(true)
      }, 300)
    }

    return clearTimer
  }, [displayText, isTyping, phraseIndex, phrases])

  return (
    <div className="pb-16">
      {/* Hero Section - Full Screen */}
      <section className="min-h-screen flex items-center relative">
        <div className="grid grid-cols-1 md:grid-cols-[55%,45%] gap-0 items-center w-full">
          {/* Left - Text Introduction */}
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="pl-12 md:pl-24 pr-8 md:pr-12"
          >
            {/* Identity Pill Tag */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mb-4"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full bg-white/5 backdrop-blur-md border-l-2 border-neon-cyan text-gray-300">
                <span>✦</span>
                <span>AI Product Manager</span>
                <span className="text-gray-500">·</span>
                <span>Shanghai</span>
              </span>
            </motion.div>

            <h1 className="text-7xl md:text-[120px] font-bold mb-4 leading-tight">
              {(language === 'en' ? personalInfo.englishName : personalInfo.name).split('').map((char, index) => (
                <GlitchLetter key={index} char={char} delay={index * 100} />
              ))}
            </h1>

            {/* Typewriter Subtitle */}
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed min-h-[2.5rem]">
              <span>{prefix}</span><span className="text-gradient">{displayText}</span>
              <span className="animate-pulse">|</span>
            </p>

            {/* Contact Icons - Horizontal with Tooltips */}
            <div className="flex items-center gap-5 mb-6">
              <motion.a
                href={`tel:${personalInfo.phone}`}
                className="group relative flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.1 }}
              >
                <Phone className="w-4 h-4 text-gray-400 group-hover:text-neon-cyan transition-colors" />
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 text-xs bg-white/10 backdrop-blur-md rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {personalInfo.phone}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-white/10 rotate-45" />
                </span>
              </motion.a>
              <motion.a
                href={`mailto:${personalInfo.email}`}
                className="group relative flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.1 }}
              >
                <Mail className="w-4 h-4 text-gray-400 group-hover:text-neon-cyan transition-colors" />
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 text-xs bg-white/10 backdrop-blur-md rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {personalInfo.email}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-white/10 rotate-45" />
                </span>
              </motion.a>
              <div className="group relative flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-default">
                <MapPin className="w-4 h-4 text-gray-400 group-hover:text-neon-cyan transition-colors" />
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 text-xs bg-white/10 backdrop-blur-md rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {locationText}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-white/10 rotate-45" />
                </span>
              </div>
              <div className="group relative flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-default">
                <MessageCircle className="w-4 h-4 text-gray-400 group-hover:text-neon-cyan transition-colors" />
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 text-xs bg-white/10 backdrop-blur-md rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {personalInfo.xiaohongshu}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-white/10 rotate-45" />
                </span>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-4 text-[14px] text-gray-500 mb-8">
              <span>{language === 'en' ? 'HKU MSc' : '港大硕士'}</span>
              <span className="text-gray-700">|</span>
              <span>{language === 'en' ? 'AI Builder' : 'AI产品'}</span>
              <span className="text-gray-700">|</span>
              <span>{language === 'en' ? 'Alibaba' : '阿里校招'}</span>
              <span className="text-gray-700">|</span>
              <span>{language === 'en' ? 'Storyteller' : '故事讲述者'}</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center gap-3">
              <motion.button
                onClick={() => {
                  document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="group relative px-6 py-3 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-purple text-white font-medium text-sm cursor-pointer overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Flowing light border effect */}
                <span className="absolute inset-0 rounded-xl overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                </span>

                {/* Button content */}
                <span className="relative z-10 flex items-center gap-1">
                  {language === 'en' ? 'Explore My Journey' : '探索我的历程'} <span className="inline-block ml-1">👇</span>
                </span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right - Photo with parallax */}
          <motion.div
            style={{ y: imageY }}
            className="relative h-[70vh] md:h-[100vh] overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.2 }}
          >
            <img
              src="/my-photo.jpg"
              alt="Avery"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Gradient mask at bottom and right */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-base)] via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-l from-[var(--color-dark-base)] via-transparent to-transparent" />
          </motion.div>
        </div>

        {/* Scroll Down Arrow - at bottom of first screen */}
        <motion.div
          className="absolute bottom-16 left-1/2 -translate-x-1/2 cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          onClick={() => {
            document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] text-neon-cyan/70 font-medium tracking-widest uppercase">Explore</span>
            <div className="relative flex items-center justify-center">
              <motion.svg
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                className="w-6 h-6 text-neon-cyan drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </motion.svg>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Timeline Section */}
      <section id="journey" className="pt-32 pb-24 px-4 md:px-8 max-w-5xl mx-auto relative">
        {/* Background Labels */}
        <div className="absolute left-0 top-0 bottom-0 w-48 pointer-events-none hidden md:block -translate-x-24">
          <span
            className="absolute left-0 top-1/2 -translate-y-1/2 text-[160px] font-bold text-neon-purple/15 select-none leading-none"
            style={{
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
            }}
          >
            {language === 'en' ? 'EDUCATION' : '學歷'}
          </span>
        </div>

        <div className="absolute right-0 top-0 bottom-0 w-48 pointer-events-none hidden md:block translate-x-24">
          <span
            className="absolute right-0 top-1/2 -translate-y-1/2 text-[160px] font-bold text-gray-900 select-none leading-none"
            style={{
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
            }}
          >
            {language === 'en' ? 'WORKING' : '職場'}
          </span>
        </div>

        <motion.div
          className="flex items-center justify-center gap-3 mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="p-3 rounded-xl bg-neon-cyan/20 relative">
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-xl bg-neon-cyan/30 blur-lg animate-pulse" />
            <Route className="w-8 h-8 text-neon-cyan relative z-10" />
          </div>
          <h2 className="text-4xl font-bold relative">
            {/* Gradient text with glow */}
            <span
              className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neon-cyan to-neon-purple"
              style={{
                textShadow: '0 0 30px rgba(6, 182, 212, 0.5), 0 0 60px rgba(168, 85, 247, 0.3)',
              }}
            >
              {language === 'en' ? 'Avery‘s Journey' : '主要经历'}
            </span>
            {/* Animated underline */}
            <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-neon-cyan via-neon-purple to-transparent animate-pulse" />
          </h2>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Central glowing line - tech style with fade effect */}
          <div className="absolute left-1/2 top-[-60px] bottom-[-60px] w-1 -translate-x-1/2">
            {/* Single gradient with explicit color stops for smooth fade */}
            <div
              className="absolute inset-0 opacity-90"
              style={{
                background: 'linear-gradient(to bottom, transparent 0%, #22d3ee 20%, #a855f7 50%, #22d3ee 80%, transparent 100%)'
              }}
            />
            {/* Core white glow */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.4) 25%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.4) 75%, transparent 100%)'
              }}
            />
          </div>

          {/* Timeline Items - Proper flexbox layout */}
          <div className="space-y-24">
            {timelineItems.map((item, index) => {
              const isEducation = item.type === 'education'

              return (
                <motion.div
                  key={`${item.type}-${index}`}
                  className="flex items-center relative"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  {/* Education: Card on left, Time on right */}
                  {isEducation ? (
                    <>
                      {/* Left side - grows from center to left */}
                      <motion.div
                        className="flex-1 flex justify-end pr-8 timeline-card-left"
                        initial={{ opacity: 0, x: 30, scale: 0.9 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: false }}
                      >
                        <Card3D className="glass-card neon-border p-3 group">
                          <div className="flex items-start gap-2">
                            {item.logoImg ? (
                              <img src={item.logoImg} alt="" className="w-8 h-8 object-contain" />
                            ) : (
                              <span className="text-xl">{item.logo}</span>
                            )}
                            <div className="flex flex-col items-start gap-0.5">
                              <h3 className="text-sm font-semibold text-white">
                                {language === 'en' ? item.school : item.schoolZh}
                              </h3>
                              <p className="text-xs text-neon-purple">
                                {language === 'en' ? item.degree : item.degreeZh}
                              </p>
                              {item.courses && (
                                <div className="flex flex-wrap gap-0.5 mt-1">
                                  {(language === 'en' ? item.courses : item.coursesZh).map((course) => (
                                    <span key={course} className="px-1.5 py-0.5 text-[9px] rounded bg-white/5 border border-white/10 text-gray-400">
                                      {course}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                          {/* Tech accent line */}
                          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Card3D>
                      </motion.div>

                      {/* Connector line - tech style */}
                      <div className="flex items-center mx-4 relative z-10">
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-neon-cyan to-neon-purple/60" />
                        <div className="w-px h-8 bg-gradient-to-b from-neon-cyan via-purple-500 to-neon-purple/40" />
                        {item.logoImg ? (
                          <motion.div
                            className="relative w-11 h-11 flex-shrink-0 -my-1"
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4 }}
                            viewport={{ once: false }}
                          >
                            <div className="absolute inset-0 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.6),0_0_30px_rgba(168,85,247,0.4)]" />
                            <div className="relative w-full h-full rounded-full bg-white border-2 border-white overflow-hidden">
                              <img src={item.logoImg} alt="" className="w-full h-full object-contain" />
                            </div>
                          </motion.div>
                        ) : (
                          <div className="relative w-4 h-4 flex-shrink-0 -my-1">
                            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple/50 animate-pulse" />
                            <div className="absolute inset-1 rounded-full bg-gradient-to-br from-cyan-300 to-purple-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
                          </div>
                        )}
                        <div className="w-px h-8 bg-gradient-to-t from-neon-purple/40 via-purple-500 to-neon-cyan" />
                        <div className="w-8 h-px bg-gradient-to-l from-transparent via-neon-purple/60 to-neon-cyan" />
                      </div>

                      {/* Time label with hover interaction */}
                      <div className="flex-1 pl-8">
                        <motion.span
                          className="text-xs text-white/50 whitespace-nowrap font-mono cursor-default"
                          whileHover={{ scale: 1.1, textShadow: "0 0 10px rgba(6, 182, 212, 0.8)" }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          {language === 'en' ? item.period : item.periodZh}
                        </motion.span>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Work: Time on left, Card on right */}
                      <div className="flex-1 flex justify-end pr-8">
                        <motion.span
                          className="text-xs text-white/50 whitespace-nowrap font-mono cursor-default"
                          whileHover={{ scale: 1.1, textShadow: "0 0 10px rgba(6, 182, 212, 0.8)" }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          {language === 'en' ? item.period : item.periodZh}
                        </motion.span>
                      </div>

                      {/* Connector line - tech style */}
                      <div className="flex items-center mx-4 relative z-10">
                        <div className="w-8 h-px bg-gradient-to-r from-transparent via-neon-cyan to-neon-purple/60" />
                        <div className="w-px h-8 bg-gradient-to-b from-neon-cyan via-purple-500 to-neon-purple/40" />
                        {item.logoImg ? (
                          <motion.div
                            className="relative w-11 h-11 flex-shrink-0 -my-1"
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4 }}
                            viewport={{ once: false }}
                          >
                            <div className="absolute inset-0 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.6),0_0_30px_rgba(168,85,247,0.4)]" />
                            <div className="relative w-full h-full rounded-full bg-white border-2 border-white overflow-hidden">
                              <img src={item.logoImg} alt="" className="w-full h-full object-contain" />
                            </div>
                          </motion.div>
                        ) : (
                          <div className="relative w-4 h-4 flex-shrink-0 -my-1">
                            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple/50 animate-pulse" />
                            <div className="absolute inset-1 rounded-full bg-gradient-to-br from-cyan-300 to-purple-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
                          </div>
                        )}
                        <div className="w-px h-8 bg-gradient-to-t from-neon-purple/40 via-purple-500 to-neon-cyan" />
                        <div className="w-8 h-px bg-gradient-to-l from-transparent via-neon-purple/60 to-neon-cyan" />
                      </div>

                      {/* Right side - grows from center to right */}
                      <motion.div
                        className="flex-1 pl-8 timeline-card-right"
                        initial={{ opacity: 0, x: -30, scale: 0.9 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: false }}
                      >
                        <Card3D className="glass-card neon-border p-3 group">
                          <div className="flex items-start gap-2">
                            {item.logoImg ? (
                              <img src={item.logoImg} alt="" className="w-8 h-8 object-contain" />
                            ) : (
                              <span className="text-xl">{item.logo}</span>
                            )}
                            <div className="flex flex-col items-start gap-0.5">
                              <h3 className="text-sm font-semibold text-white">
                                {language === 'en' ? item.company : item.companyZh}
                              </h3>
                              <p className="text-xs text-neon-cyan">
                                {language === 'en' ? item.role : item.roleZh}
                              </p>
                              {item.description && (
                                <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                                  {language === 'en' ? item.description : item.descriptionZh}
                                </p>
                              )}
                            </div>
                          </div>
                          {/* Tech accent line */}
                          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Card3D>
                      </motion.div>
                    </>
                  )}
                </motion.div>
              )
            })}
          </div>

        </div>
      </section>

      {/* Bottom Navigation Section */}
      <section className="py-20 px-4 md:px-8 max-w-5xl mx-auto relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-cyan/5 to-transparent pointer-events-none" />
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="glass-card neon-border p-8 relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Tech grid background */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)`,
                backgroundSize: '30px 30px'
              }} />
            </div>

            <div className="relative flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
              {/* Projects Button */}
              <motion.button
                onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'projects' }))}
                className="group flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30 hover:border-neon-cyan/60 transition-all duration-300 cursor-pointer"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(6,182,212,0.4)' }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-10 h-10 rounded-lg bg-neon-cyan/20 flex items-center justify-center group-hover:bg-neon-cyan/30 transition-colors">
                  <Folder className="w-5 h-5 text-neon-cyan" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-gray-400 uppercase tracking-wider">{language === 'en' ? 'Explore' : '探索'}</p>
                  <p className="text-lg font-semibold text-white">{language === 'en' ? 'Projects' : '项目作品'}</p>
                </div>
                <div className="w-6 h-6 rounded-full border border-neon-cyan/50 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <ArrowUp className="w-3 h-3 text-neon-cyan rotate-45" />
                </div>
              </motion.button>

              {/* Library Button */}
              <motion.button
                onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'library' }))}
                className="group flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-neon-purple/20 to-pink-500/20 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300 cursor-pointer"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(168,85,247,0.4)' }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-10 h-10 rounded-lg bg-neon-purple/20 flex items-center justify-center group-hover:bg-neon-purple/30 transition-colors">
                  <BookOpen className="w-5 h-5 text-neon-purple" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-gray-400 uppercase tracking-wider">{language === 'en' ? 'Browse' : '浏览'}</p>
                  <p className="text-lg font-semibold text-white">{language === 'en' ? 'Library' : '知识库'}</p>
                </div>
                <div className="w-6 h-6 rounded-full border border-neon-purple/50 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <ArrowUp className="w-3 h-3 text-neon-purple rotate-45" />
                </div>
              </motion.button>
            </div>

          </motion.div>
        </div>
      </section>

      {/* Footer Section */}
      <section className="relative h-[50vh] overflow-hidden">
        {/* Giant Watermark Text */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-[18vw] font-black text-white/[0.04] leading-none text-center select-none"
            style={{ fontFamily: 'Inter, SF Pro Display, -apple-system, sans-serif' }}
          >
            AVERY
          </h2>
        </motion.div>

        {/* Foreground Info Layer */}
        <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-4">
          <div className="glass-card px-8 py-4 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <a href={`mailto:${personalInfo.email}`} className="hover:text-white transition-colors">{personalInfo.email}</a>
            <span>|</span>
            <span>{personalInfo.phone}</span>
            <span>|</span>
            <span>{locationText}</span>
          </div>
          <p className="text-xs text-gray-500">© 2024 Avery Hu. All rights reserved.</p>
        </div>
      </section>
    </div>
  )
}
