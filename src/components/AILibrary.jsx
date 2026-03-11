import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Video, Users, Package, ExternalLink, Youtube, Lightbulb } from 'lucide-react'
import Card3D from './Card3D'
import { useLanguage } from './LanguageContext'

const videos = [
  {
    title: 'Building AI Products in 2025',
    titleZh: '2025 年构建 AI 产品',
    author: 'Sam Altman',
    url: '#',
    description: 'Insights on the future of AI product development and opportunities.',
    descriptionZh: '关于 AI 产品开发未来和机遇的见解。',
  },
  {
    title: 'The Future of Foundation Models',
    titleZh: '基础模型的未来',
    author: 'Andrej Karpathy',
    url: '#',
    description: 'Deep dive into the evolution of large language models.',
    descriptionZh: '深入了解大型语言模型的演进。',
  },
  {
    title: 'AI Engineering Best Practices',
    titleZh: 'AI 工程最佳实践',
    author: 'Chip Huyen',
    url: '#',
    description: 'Practical patterns for building production AI systems.',
    descriptionZh: '构建生产级 AI 系统的实用模式。',
  },
]

const people = [
  {
    name: 'Sam Altman',
    role: 'CEO, OpenAI',
    url: '#',
    reason: 'Leading the AGI mission and sharing vision for AI future.',
    reasonZh: '领导 AGI 使命，分享 AI 未来的愿景。',
  },
  {
    name: 'Andrej Karpathy',
    role: 'AI Researcher',
    url: '#',
    reason: 'Excellent educational content on neural networks and LLMs.',
    reasonZh: '关于神经网络和 LLMs 的优质教育内容。',
  },
  {
    name: 'Chip Huyen',
    role: 'AI Engineer',
    url: '#',
    reason: 'Practical ML engineering insights and great books.',
    reasonZh: '实用的 ML 工程见解和好书。',
  },
  {
    name: 'Dylan Field',
    role: 'CEO, Figma',
    url: '#',
    reason: 'Design and AI product thinking pioneer.',
    reasonZh: '设计与 AI 产品思维的先驱。',
  },
]

const products = [
  {
    name: 'Claude',
    type: 'AI Assistant',
    url: 'https://claude.ai',
    description: 'Thoughtful AI companion with excellent reasoning capabilities.',
    descriptionZh: '具有出色推理能力的贴心 AI 伙伴。',
  },
  {
    name: 'Cursor',
    type: 'AI Code Editor',
    url: 'https://cursor.sh',
    description: 'AI-first code editor transforming how we write software.',
    descriptionZh: '以 AI 为先的代码编辑器，改变我们编写软件的方式。',
  },
  {
    name: 'Figma',
    type: 'Design Tool',
    url: 'https://figma.com',
    description: 'Collaborative design with AI features built-in.',
    descriptionZh: '内置 AI 功能的协作设计工具。',
  },
  {
    name: 'Perplexity',
    type: 'AI Search',
    url: 'https://perplexity.ai',
    description: 'AI-powered search engine with citation-based answers.',
    descriptionZh: '基于引用答案的 AI 驱动搜索引擎。',
  },
]

function ResourceCard({ icon: Icon, title, titleZh, items, delay, linkIcon: LinkIcon = ExternalLink }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const { language } = useLanguage()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      <Card3D className="glass-card neon-border p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-neon-cyan/20">
          <Icon className="w-5 h-5 text-neon-cyan" />
        </div>
        <h3 className="text-xl font-semibold text-white">{language === 'en' ? title : titleZh}</h3>
      </div>

      <div className="space-y-4">
        {items.map((item, index) => (
          <motion.a
            key={item.name || item.title}
            href={item.url || '#'}
            className="block p-4 rounded-xl bg-white/5 border border-white/5 hover:border-neon-cyan/30 transition-colors group"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: delay + 0.1 * index }}
            whileHover={{ x: 4 }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-medium text-white group-hover:text-neon-cyan transition-colors">
                  {item.name || item.title}
                </h4>
                <p className="text-sm text-gray-400 mt-1">
                  {language === 'en' ? (item.description || item.reason) : (item.descriptionZh || item.reasonZh)}
                </p>
                {(item.author || item.role) && (
                  <p className="text-xs text-neon-cyan mt-2">
                    {item.author || item.role}
                  </p>
                )}
              </div>
              <LinkIcon className="w-4 h-4 text-gray-500 group-hover:text-neon-cyan transition-colors flex-shrink-0 mt-1" />
            </div>
          </motion.a>
        ))}
      </div>
      </Card3D>
    </motion.div>
  )
}

export default function AILibrary() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { language, t } = useLanguage()

  const subtitle = language === 'en'
    ? 'Curated resources, people, and products that inspire my journey in AI and technology.'
    : '激励我 AI 和技术之旅的精选资源、人物和产品。'

  return (
    <section className="min-h-screen py-24 px-6" id="library">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-block mb-4 px-4 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan text-sm"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            {t('Resources')}
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            AI <span className="text-gradient">{language === 'en' ? 'Learning' : '学习'}</span> Library
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        {/* Three Columns */}
        <div className="grid md:grid-cols-3 gap-6">
          <ResourceCard
            icon={Video}
            title="Featured Videos"
            titleZh="精选视频"
            items={videos}
            delay={0.1}
            linkIcon={Youtube}
          />
          <ResourceCard
            icon={Users}
            title="People I Like"
            titleZh="值得关注的人"
            items={people}
            delay={0.2}
          />
          <ResourceCard
            icon={Package}
            title="Products I Like"
            titleZh="推荐产品"
            items={products}
            delay={0.3}
          />
        </div>

        {/* Additional Section: Learning Notes */}
        <motion.div
          className="mt-12 glass-card neon-border p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-neon-cyan/20">
              <Lightbulb className="w-5 h-5 text-neon-cyan" />
            </div>
            <h3 className="text-xl font-semibold text-white">{t('Learning Philosophy')}</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-neon-cyan font-medium mb-2">{t('Stay Curious')}</h4>
              <p className="text-gray-400 text-sm">
                {language === 'en'
                  ? 'The AI landscape evolves rapidly. Stay humble, keep learning, and embrace new paradigms.'
                  : 'AI 领域发展迅速。保持谦逊，持续学习，拥抱新范式。'}
              </p>
            </div>
            <div>
              <h4 className="text-neon-cyan font-medium mb-2">{t('Build in Public')}</h4>
              <p className="text-gray-400 text-sm">
                {language === 'en'
                  ? 'Ship projects, share learnings, and connect with the community. The best way to learn is by doing.'
                  : '发布项目，分享学习成果，连接社区。最好的学习方式是实践。'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
