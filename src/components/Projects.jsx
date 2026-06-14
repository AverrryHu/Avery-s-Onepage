import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code, ExternalLink, Sparkles, Youtube, Zap } from 'lucide-react'
import Card3D from './Card3D'
import { useLanguage } from './LanguageContext'

const projects = [
  {
    id: 1,
    title: 'AveryHu.world',
    titleZh: 'AveryHu.world',
    kind: 'Personal Website',
    kindZh: '个人网站',
    description: 'My personal homepage and AI-product storytelling hub, bringing together background, projects, learning resources, and public-facing work.',
    descriptionZh: '我的个人主页与 AI 产品叙事入口，集中展示背景、项目、学习资源和公开作品。',
    highlights: ['Portfolio narrative', 'AI learning library', 'Motion-driven interface'],
    highlightsZh: ['个人叙事展示', 'AI 学习资料库', '动态交互界面'],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Netlify'],
    size: 'bento-item-wide',
    icon: <Sparkles className="w-8 h-8" />,
    url: 'https://averyhu.world',
    domain: 'averyhu.world',
  },
  {
    id: 2,
    title: 'OnlySubs',
    titleZh: 'OnlySubs',
    kind: 'Focused Content Feed',
    kindZh: '专注订阅流',
    description: 'A clean subscription workspace for YouTube and podcasts, with channel management, unread states, transcript extraction, and a quieter learning feed.',
    descriptionZh: '一个聚合 YouTube 与播客订阅的干净工作台，支持频道管理、未读状态、文字稿提取和更安静的学习流。',
    highlights: ['YouTube + podcast feeds', 'Transcript extraction', 'Supabase auth'],
    highlightsZh: ['聚合视频与播客', '一键提取文字稿', '账号与订阅同步'],
    tech: ['React', 'Vite', 'FastAPI', 'Supabase', 'Netlify'],
    size: 'bento-item-wide',
    icon: <Youtube className="w-8 h-8" />,
    url: 'https://onlysubs.netlify.app',
    domain: 'onlysubs.netlify.app',
  },
  {
    id: 3,
    title: 'Escape Alcohol Simulator',
    titleZh: '逃酒模拟器',
    kind: 'Interactive Mini-game',
    kindZh: '互动模拟器',
    description: 'A playable social-scenario game where choices, sobriety and face stats, achievements, and random outcomes turn escaping a drinking night into a simulation.',
    descriptionZh: '一个酒局叙事小游戏，用多轮选择、清醒值、面子值、成就和随机事件，把“如何体面逃酒”做成可玩的社交模拟。',
    highlights: ['Branching choices', 'Stats + achievements', 'Taro H5 / mini program'],
    highlightsZh: ['多轮分支选择', '数值与成就系统', 'Taro H5 / 小程序'],
    tech: ['React', 'Taro', 'TypeScript', 'Tailwind CSS', 'Netlify'],
    size: 'bento-item-wide',
    icon: <Zap className="w-8 h-8" />,
    url: 'https://taojiu.netlify.app',
    domain: 'taojiu.netlify.app',
  },
]

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const { language } = useLanguage()

  return (
    <motion.div
      ref={ref}
      className={project.size}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Card3D className="h-full glass-card neon-border p-6 relative overflow-hidden cursor-pointer">
        <motion.div
          className="h-full group"
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

        {/* Background Gradient */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-neon-cyan/20 transition-colors duration-300" />
        <div className="absolute bottom-0 left-1/3 w-40 h-40 bg-neon-purple/10 rounded-full blur-3xl translate-y-1/2 group-hover:bg-neon-purple/20 transition-colors duration-300" />

        <div className="relative z-10 h-full flex flex-col">
          {/* Icon & Title */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-cyan-dim/20 group-hover:from-neon-cyan/30 group-hover:to-neon-cyan-dim/30 transition-colors">
                <div className="text-neon-cyan">
                  {project.icon}
                </div>
              </div>
              <span className="text-xs uppercase tracking-[0.18em] text-neon-cyan/80">
                {language === 'en' ? project.kind : project.kindZh}
              </span>
            </div>
            <motion.a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              title={language === 'en' ? `Open ${project.title}` : `打开 ${project.titleZh}`}
              aria-label={language === 'en' ? `Open ${project.title}` : `打开 ${project.titleZh}`}
              className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          </div>

          <div className="grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(240px,0.8fr)] md:items-end">
            <div>
              {/* Content */}
              <h3 className="text-2xl font-semibold text-white mb-3 group-hover:text-neon-cyan transition-colors">
                {language === 'en' ? project.title : project.titleZh}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-2xl">
                {language === 'en' ? project.description : project.descriptionZh}
              </p>

              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-neon-cyan hover:text-white transition-colors"
              >
                <Code className="w-4 h-4" />
                {project.domain}
              </a>
            </div>

            <div>
              <div className="grid gap-2 mb-5">
                {(language === 'en' ? project.highlights : project.highlightsZh).map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-gray-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan shadow-[0_0_10px_rgba(6,182,212,0.9)]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs rounded-md bg-white/5 border border-white/10 text-gray-300 group-hover:border-neon-cyan/30 group-hover:text-neon-cyan transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Corner Accent */}
        <div className="absolute bottom-0 left-0 w-16 h-16 overflow-hidden">
          <div className="absolute bottom-0 left-0 w-px h-8 bg-gradient-to-t from-neon-cyan/50 to-transparent" />
          <div className="absolute bottom-0 left-0 h-px w-8 bg-gradient-to-r from-neon-cyan/50 to-transparent" />
        </div>
        </motion.div>
      </Card3D>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { language, t } = useLanguage()

  const subtitle = language === 'en'
    ? 'Recent experiments shipped with vibe coding, from my own portfolio to focused content tools and playful simulations.'
    : '近期用 Vibe Coding 做出的上线项目，从个人网站到内容订阅工具，再到互动模拟器。'

  return (
    <section className="min-h-screen py-24 px-6" id="projects">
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
            {t('My Work')}
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Vibe Coding</span> {language === 'en' ? 'Projects' : '项目'}
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="bento-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
