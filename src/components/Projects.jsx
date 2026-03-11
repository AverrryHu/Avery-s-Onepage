import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code, ExternalLink, Github, Terminal, Database, Layers, Sparkles, Zap } from 'lucide-react'
import Card3D from './Card3D'
import { useLanguage } from './LanguageContext'

const projects = [
  {
    id: 1,
    title: 'DeFi Gaming Platform',
    titleZh: 'DeFi 游戏平台',
    description: 'A blockchain-based gaming platform converting Web apps to DApps with React and Solidity.',
    descriptionZh: '基于区块链的游戏平台，使用 React 和 Solidity 将 Web 应用转换为 DApp。',
    tech: ['React', 'Solidity', 'Web3.js', 'Hardhat'],
    size: 'bento-item-2',
    icon: <Zap className="w-8 h-8" />,
    demo: '#',
  },
  {
    id: 2,
    title: 'Traffic Prediction AI',
    titleZh: '交通预测 AI',
    description: 'Graph Neural Network for traffic flow prediction using MXNet deep learning framework.',
    descriptionZh: '使用 MXNet 深度学习框架进行交通流量预测的图神经网络。',
    tech: ['Python', 'MXNet', 'GNN', 'TensorFlow'],
    size: 'bento-item-1',
    icon: <Layers className="w-8 h-8" />,
    demo: '#',
  },
  {
    id: 3,
    title: 'E-commerce Analytics',
    titleZh: '电商数据分析',
    description: 'Real-time data analytics dashboard for e-commerce platforms with ML-powered insights.',
    descriptionZh: '为电商平台提供实时数据分析仪表板和 ML 驱动的洞察。',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Python'],
    size: 'bento-item-3',
    icon: <Database className="w-8 h-8" />,
    demo: '#',
  },
  {
    id: 4,
    title: 'AI Chat Interface',
    titleZh: 'AI 聊天界面',
    description: 'Modern AI chat application with streaming responses and conversation history.',
    descriptionZh: '具有流式响应和对话历史的现代 AI 聊天应用。',
    tech: ['React', 'Node.js', 'WebSocket', 'OpenAI'],
    size: 'bento-item-1',
    icon: <Sparkles className="w-8 h-8" />,
    demo: '#',
  },
  {
    id: 5,
    title: 'Portfolio v1',
    titleZh: '作品集 v1',
    description: 'My first personal portfolio website built with modern web technologies.',
    descriptionZh: '使用现代 Web 技术构建的个人作品集网站。',
    tech: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    size: 'bento-item-1',
    icon: <Code className="w-8 h-8" />,
    demo: '#',
  },
  {
    id: 6,
    title: 'CLI Tools Collection',
    titleZh: '命令行工具集',
    description: 'Useful command-line utilities for development productivity.',
    descriptionZh: '提高开发效率的实用命令行工具。',
    tech: ['Node.js', 'TypeScript', 'Commander'],
    size: 'bento-item-1',
    icon: <Terminal className="w-8 h-8" />,
    demo: '#',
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

        <div className="relative z-10 h-full flex flex-col">
          {/* Icon & Title */}
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-cyan-dim/20 group-hover:from-neon-cyan/30 group-hover:to-neon-cyan-dim/30 transition-colors">
              <div className="text-neon-cyan">
                {project.icon}
              </div>
            </div>
            <div className="flex gap-2">
              <motion.a
                href={project.demo}
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ExternalLink className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="#"
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Github className="w-4 h-4" />
              </motion.a>
            </div>
          </div>

          {/* Content */}
          <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-neon-cyan transition-colors">
            {language === 'en' ? project.title : project.titleZh}
          </h3>
          <p className="text-gray-400 text-sm mb-4 flex-grow">
            {language === 'en' ? project.description : project.descriptionZh}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mt-auto">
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
    ? 'A collection of projects exploring the intersection of AI, blockchain, and modern web development.'
    : '探索 AI、区块链和现代 Web 开发交叉领域的项目集。'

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
