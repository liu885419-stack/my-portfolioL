export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">关于我</h1>
      
      <div className="prose dark:prose-invert max-w-none">
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          你好！这里是我的在线简历和个人介绍占位符。在这里你可以详细描述你的教育背景、工作经历以及你热爱的技术栈。
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">工作经历</h2>
        <div className="space-y-6">
          <div className="border-l-2 border-gray-200 dark:border-gray-700 pl-4">
            <h3 className="text-xl font-medium">高级前端工程师 @ 某某科技公司</h3>
            <p className="text-sm text-gray-500 mb-2">2021年至今</p>
            <p className="text-gray-600 dark:text-gray-400">负责公司核心业务线的前端架构设计与性能优化，带领团队完成多个重要项目的重构。</p>
          </div>
          <div className="border-l-2 border-gray-200 dark:border-gray-700 pl-4">
            <h3 className="text-xl font-medium">前端开发工程师 @ 某某互联网公司</h3>
            <p className="text-sm text-gray-500 mb-2">2018年 - 2021年</p>
            <p className="text-gray-600 dark:text-gray-400">参与开发和维护多个高并发的Web应用，熟练使用React和Vue技术栈。</p>
          </div>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4">技能专长</h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300">
          <li>精通 HTML, CSS, JavaScript / TypeScript</li>
          <li>熟练掌握现代前端框架：React, Vue, Next.js</li>
          <li>熟悉后端技术与数据库：Node.js, Express, MongoDB</li>
          <li>熟悉工程化与部署：Webpack, Vite, Git, Docker</li>
        </ul>
      </div>
    </div>
  );
}
