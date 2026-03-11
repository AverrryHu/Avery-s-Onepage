import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import { useLanguage } from './LanguageContext'

const personalInfo = {
  name: '胡史喆',
  englishName: 'Avery',
  location: 'Shanghai, China',
  phone: '+86 180-6927-1081',
  email: 'u3598487@connect.hku.hk',
  xiaohongshu: 'Avery胡',
}

const skills = [
  'Product Management', 'AI/ML', 'Data Analysis', 'Blockchain',
  'React', 'Solidity', 'UI/UX Design', 'User Research',
]

const skillsZh = [
  '产品管理', 'AI/ML', '数据分析', '区块链',
  'React', 'Solidity', 'UI/UX 设计', '用户研究',
]

export default function IntroContent() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const { language, t } = useLanguage()

  const displaySkills = language === 'en' ? skills : skillsZh
  const title = t('AI Product Manager')
  const titleText = language === 'en' ? `${personalInfo.englishName} — ${title}` : `${personalInfo.name} — ${title}`
  const locationText = language === 'en' ? personalInfo.location : '中国上海'

  return (
    <motion.div
      ref={ref}
      className="min-h-screen pt-24 pb-16 px-8"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <div className="relative inline-block">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-neon-cyan/30 shadow-lg shadow-neon-cyan/20">
                <img
                  src="https://minimax-algeng-chat-tts.oss-cn-wulanchabu.aliyuncs.com/ccv2%2F2026-03-09%2FMiniMax-M2.5%2F2029101431595737970%2Fb43633372cb8e408b6e5f40e7319f96153cbaca9becc8526c32e61b80f3dc05c..jpeg?Expires=1773149424&OSSAccessKeyId=LTAI5tGLnRTkBjLuYPjNcKQ8&Signature=0wc4znuaMirFwFo9dO9HUpurxs8%3D"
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
            {title}
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-bold mb-4">
            <span className="text-gradient">{personalInfo.name}</span>
          </h1>
          <p className="text-2xl md:text-3xl text-gray-400 mb-8">
            {titleText}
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
              <span className="text-sm">{locationText}</span>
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
            {displaySkills.map((skill, index) => (
              <motion.span
                key={skill}
                className="px-3 py-1 text-sm rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-gray-300"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
