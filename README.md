# Avery's Onepage｜Avery 的个人主页

一个面向 AI 产品与个人作品展示的双语 One Page 网站。

这里集中呈现 Avery 的个人介绍、教育与工作经历、项目作品，以及持续整理的 AI 学习资源。网站强调轻量叙事和动态交互，希望访客能够在一页内快速了解“我是谁、做过什么、正在关注什么”。

🔗 在线访问：[averyhu.world](https://averyhu.world)

## 主要内容

- **个人主页**：自我介绍、能力标签、主要经历与联系方式
- **项目作品**：集中展示个人项目、产品实践及相关链接
- **AI 资料库**：整理值得关注的 AI 文章、人物与产品
- **中英双语**：可在中文和英文之间切换
- **动态交互**：包含页面过渡、时间线、3D 卡片和微动效
- **响应式布局**：适配桌面端和移动端浏览

## 技术栈

- React 18
- Vite 6
- Tailwind CSS
- Framer Motion
- Lucide React

## 本地运行

请先安装 [Node.js](https://nodejs.org/) 18 或更高版本。

```bash
git clone https://github.com/AverrryHu/Avery-s-Onepage.git
cd Avery-s-Onepage
npm install
npm run dev
```

启动后，根据终端提示在浏览器中打开本地地址。

## 常用命令

```bash
# 启动开发环境
npm run dev

# 检查代码
npm run lint

# 构建生产版本
npm run build

# 本地预览构建结果
npm run preview
```

## 项目结构

```text
src/
├── components/      # 主页、经历、项目、AI 资料库等页面组件
├── App.jsx          # 页面导航与切换逻辑
├── main.jsx         # 应用入口
└── index.css        # 全局样式
public/              # 图片、Logo 等静态资源
```

## 如何改成自己的主页

如果你想基于这个项目搭建个人网站，可以优先修改：

1. `src/components/HomePage.jsx`：个人信息、经历与主页内容
2. `src/components/Projects.jsx`：项目卡片和作品链接
3. `src/components/AILibrary.jsx`：AI 学习资源
4. `src/components/LanguageContext.jsx`：中英文案
5. `public/`：头像、公司或学校 Logo 等静态资源

修改后运行 `npm run build`，即可生成可部署的静态文件。

## 说明

这是一个持续更新中的个人项目，内容会随着经历、项目和关注方向不断调整。仓库目前未附带开源许可证，如需大范围复用或商业使用，请先联系作者。
