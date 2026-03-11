import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap } from 'lucide-react'
import Card3D from './Card3D'
import { useLanguage } from './LanguageContext'

const education = [
  {
    school: 'Hong Kong University',
    schoolZh: '香港大学',
    degree: 'MSc in Innovative Design and Technology',
    degreeZh: '创新设计与技术理学硕士',
    period: '2022.09 - 2024.07',
    periodZh: '2022.09 - 2024.07',
    courses: ['Machine Learning', 'Data Mining', 'Cybersecurity', 'Blockchain', 'Game Theory'],
    coursesZh: ['机器学习', '数据挖掘', '网络安全', '区块链', '博弈论'],
  },
  {
    school: 'Beihang University',
    schoolZh: '北京航空航天大学',
    degree: 'BEng in Communication Engineering',
    degreeZh: '通信工程工学学士',
    period: '2018.09 - 2022.06',
    periodZh: '2018.09 - 2022.06',
    courses: ['Signal & Systems', 'Embedded Systems', 'Image Processing', 'Probability'],
    coursesZh: ['信号与系统', '嵌入式系统', '图像处理', '概率论'],
  },
]

export default function EducationContent() {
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
            <GraduationCap className="w-8 h-8 text-neon-cyan" />
          </div>
          <h2 className="text-4xl font-bold text-white">{t('Education')}</h2>
        </motion.div>

        {/* Education Cards */}
        <div className="space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            >
              <Card3D className="glass-card neon-border p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">
                      {language === 'en' ? edu.school : edu.schoolZh}
                    </h3>
                    <p className="text-neon-cyan text-lg mt-1">
                      {language === 'en' ? edu.degree : edu.degreeZh}
                    </p>
                  </div>
                  <span className="text-sm text-gray-500 mt-2 md:mt-0 px-3 py-1 bg-white/5 rounded-full">
                    {language === 'en' ? edu.period : edu.periodZh}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(language === 'en' ? edu.courses : edu.coursesZh).map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1 text-sm rounded-lg bg-white/5 border border-white/10 text-gray-400"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
