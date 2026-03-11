import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase } from 'lucide-react'
import Card3D from './Card3D'
import { useLanguage } from './LanguageContext'

const experience = [
  {
    company: 'ByteDance',
    companyZh: '字节跳动',
    role: 'Commercial Product Manager (Intern)',
    roleZh: '商业产品经理（实习）',
    period: '2023.06 - 2024.02',
    periodZh: '2023.06 - 2024.02',
    description: 'Built NPS satisfaction system for Douyin commercial services',
    descriptionZh: '为抖音商业服务搭建 NPS 满意度系统',
  },
  {
    company: 'Kuaishou',
    companyZh: '快手',
    role: 'Search Ads PM (Intern)',
    roleZh: '搜索广告产品经理（实习）',
    period: '2023.03 - 2023.06',
    periodZh: '2023.03 - 2023.06',
    description: 'Optimized search ad display formats for Kuaishou App',
    descriptionZh: '优化快手 App 搜索广告展示形式',
  },
  {
    company: 'NetEase',
    companyZh: '网易',
    role: 'K12 Product Manager (Intern)',
    roleZh: 'K12 产品经理（实习）',
    period: '2022.07 - 2022.12',
    periodZh: '2022.07 - 2022.12',
    description: 'Product iteration for Youdao AI Learning App',
    descriptionZh: '有道 AI 学习 App 产品迭代',
  },
]

export default function ExperienceContent() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { language, t } = useLanguage()

  return (
    <motion.div
      ref={ref}
      className="min-h-screen pt-24 pb-16 px-8"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="p-3 rounded-xl bg-neon-cyan/20">
            <Briefcase className="w-8 h-8 text-neon-cyan" />
          </div>
          <h2 className="text-4xl font-bold text-white">{t('Work Experience')}</h2>
        </motion.div>

        {/* Experience Cards */}
        <div className="space-y-6">
          {experience.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            >
              <Card3D className="glass-card neon-border breathing-glow p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">
                      {language === 'en' ? exp.company : exp.companyZh}
                    </h3>
                    <p className="text-neon-cyan text-lg mt-1">
                      {language === 'en' ? exp.role : exp.roleZh}
                    </p>
                  </div>
                  <span className="text-sm text-gray-500 mt-2 md:mt-0 px-3 py-1 bg-white/5 rounded-full">
                    {language === 'en' ? exp.period : exp.periodZh}
                  </span>
                </div>
                <p className="text-gray-400 text-lg">
                  {language === 'en' ? exp.description : exp.descriptionZh}
                </p>
              </Card3D>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
