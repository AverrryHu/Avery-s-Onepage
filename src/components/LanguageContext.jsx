import { createContext, useContext, useState } from 'react'

const translations = {
  en: {
    // Sidebar
    'Intro': 'Intro',
    'About Me': 'About Me',
    'Education': 'Education',
    'Background': 'Background',
    'Experience': 'Experience',
    'Work History': 'Work History',
    'Projects': 'Projects',
    'My Work': 'My Work',
    'AI Library': 'AI Library',
    'Resources': 'Resources',

    // Intro
    'AI Product Manager': 'AI Product Manager',

    // Education
    'MSc in Innovative Design and Technology': 'MSc in Innovative Design and Technology',
    'BEng in Communication Engineering': 'BEng in Communication Engineering',
    'Machine Learning': 'Machine Learning',
    'Data Mining': 'Data Mining',
    'Cybersecurity': 'Cybersecurity',
    'Blockchain': 'Blockchain',
    'Game Theory': 'Game Theory',
    'Signal & Systems': 'Signal & Systems',
    'Embedded Systems': 'Embedded Systems',
    'Image Processing': 'Image Processing',
    'Probability': 'Probability',

    // Experience
    'Work Experience': 'Work Experience',
    'Commercial Product Manager (Intern)': 'Commercial Product Manager (Intern)',
    'Search Ads PM (Intern)': 'Search Ads PM (Intern)',
    'K12 Product Manager (Intern)': 'K12 Product Manager (Intern)',
    'Built NPS satisfaction system for Douyin commercial services': 'Built NPS satisfaction system for Douyin commercial services',
    'Optimized search ad display formats for Kuaishou App': 'Optimized search ad display formats for Kuaishou App',
    'Product iteration for Youdao AI Learning App': 'Product iteration for Youdao AI Learning App',

    // Projects
    'Vibe Coding Projects': 'Vibe Coding Projects',
    'DeFi Gaming Platform': 'DeFi Gaming Platform',
    'A blockchain-based gaming platform converting Web apps to DApps with React and Solidity.': 'A blockchain-based gaming platform converting Web apps to DApps with React and Solidity.',
    'Traffic Prediction AI': 'Traffic Prediction AI',
    'Graph Neural Network for traffic flow prediction using MXNet deep learning framework.': 'Graph Neural Network for traffic flow prediction using MXNet deep learning framework.',
    'E-commerce Analytics': 'E-commerce Analytics',
    'Real-time data analytics dashboard for e-commerce platforms with ML-powered insights.': 'Real-time data analytics dashboard for e-commerce platforms with ML-powered insights.',
    'AI Chat Interface': 'AI Chat Interface',
    'Modern AI chat application with streaming responses and conversation history.': 'Modern AI chat application with streaming responses and conversation history.',
    'Portfolio v1': 'Portfolio v1',
    'My first personal portfolio website built with modern web technologies.': 'My first personal portfolio website built with modern web technologies.',
    'CLI Tools Collection': 'CLI Tools Collection',
    'Useful command-line utilities for development productivity.': 'Useful command-line utilities for development productivity.',

    // AI Library
    'AI Learning Library': 'AI Learning Library',
    'Featured Videos': 'Featured Videos',
    'People I Like': 'People I Like',
    'Products I Like': 'Products I Like',
    'Learning Philosophy': 'Learning Philosophy',
    'Stay Curious': 'Stay Curious',
    'Build in Public': 'Build in Public',
    'The AI landscape evolves rapidly. Stay humble, keep learning, and embrace new paradigms.': 'The AI landscape evolves rapidly. Stay humble, keep learning, and embrace new paradigms.',
    'Ship projects, share learnings, and connect with the community. The best way to learn is by doing.': 'Ship projects, share learnings, and connect with the community. The best way to learn is by doing.',

    // Footer
    'Designed & Built by Avery Hu': 'Designed & Built by Avery Hu',
  },
  zh: {
    // Sidebar
    'Intro': '关于我',
    'Self Intro': '个人简介',
    'About Me': '关于我',
    'Education': '教育背景',
    'Background': '学历背景',
    'Experience': '工作经历',
    'Work History': '工作经历',
    'Projects': '项目展示',
    'My Work': '我的作品',
    'AI Library': 'AI 资料库',
    'Resources': '学习资源',

    // Intro
    'AI Product Manager': 'AI 产品经理',

    // Education
    'MSc in Innovative Design and Technology': '创新设计与技术理学硕士',
    'BEng in Communication Engineering': '通信工程工学学士',
    'Machine Learning': '机器学习',
    'Data Mining': '数据挖掘',
    'Cybersecurity': '网络安全',
    'Blockchain': '区块链',
    'Game Theory': '博弈论',
    'Signal & Systems': '信号与系统',
    'Embedded Systems': '嵌入式系统',
    'Image Processing': '图像处理',
    'Probability': '概率论',

    // Experience
    'Work Experience': '工作经历',
    'Commercial Product Manager (Intern)': '商业产品经理（实习）',
    'Search Ads PM (Intern)': '搜索广告产品经理（实习）',
    'K12 Product Manager (Intern)': 'K12 产品经理（实习）',
    'Built NPS satisfaction system for Douyin commercial services': '为抖音商业服务搭建 NPS 满意度系统',
    'Optimized search ad display formats for Kuaishou App': '优化快手 App 搜索广告展示形式',
    'Product iteration for Youdao AI Learning App': '有道 AI 学习 App 产品迭代',

    // Projects
    'Vibe Coding Projects': 'Vibe Coding 项目',
    'DeFi Gaming Platform': 'DeFi 游戏平台',
    'A blockchain-based gaming platform converting Web apps to DApps with React and Solidity.': '基于区块链的游戏平台，使用 React 和 Solidity 将 Web 应用转换为 DApp。',
    'Traffic Prediction AI': '交通预测 AI',
    'Graph Neural Network for traffic flow prediction using MXNet deep learning framework.': '使用 MXNet 深度学习框架进行交通流量预测的图神经网络。',
    'E-commerce Analytics': '电商数据分析',
    'Real-time data analytics dashboard for e-commerce platforms with ML-powered insights.': '为电商平台提供实时数据分析仪表板和 ML 驱动的洞察。',
    'AI Chat Interface': 'AI 聊天界面',
    'Modern AI chat application with streaming responses and conversation history.': '具有流式响应和对话历史的现代 AI 聊天应用。',
    'Portfolio v1': '作品集 v1',
    'My first personal portfolio website built with modern web technologies.': '使用现代 Web 技术构建的个人作品集网站。',
    'CLI Tools Collection': '命令行工具集',
    'Useful command-line utilities for development productivity.': '提高开发效率的实用命令行工具。',

    // AI Library
    'AI Learning Library': 'AI学习资料库',
    'Featured Videos': '精选视频',
    'People I Like': '值得关注的人',
    'Products I Like': '推荐产品',
    'Learning Philosophy': '学习理念',
    'Stay Curious': '保持好奇',
    'Build in Public': '公开分享',
    'The AI landscape evolves rapidly. Stay humble, keep learning, and embrace new paradigms.': 'AI 领域发展迅速。保持谦逊，持续学习，拥抱新范式。',
    'Ship projects, share learnings, and connect with the community. The best way to learn is by doing.': '发布项目，分享学习成果，连接社区。最好的学习方式是实践。',

    // Footer
    'Designed & Built by Avery Hu': '由胡史喆设计与构建',
  }
}

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')

  const t = (key) => {
    return translations[language][key] || key
  }

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'zh' : 'en')
  }

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
