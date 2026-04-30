export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "电商后台管理系统",
      description: "基于 React 和 Ant Design 开发的企业级电商后台管理系统，包含完整的权限管理和数据可视化分析功能。",
      tags: ["React", "TypeScript", "Ant Design"],
    },
    {
      id: 2,
      title: "个人博客系统",
      description: "使用 Next.js 和 Tailwind CSS 构建的高性能静态博客，支持 Markdown 解析、暗黑模式和 SEO 优化。",
      tags: ["Next.js", "Tailwind CSS", "MDX"],
    },
    {
      id: 3,
      title: "移动端任务管理App",
      description: "跨平台任务管理应用，帮助用户高效规划日程，具备离线同步和消息推送功能。",
      tags: ["React Native", "Redux", "Firebase"],
    },
    {
      id: 4,
      title: "开源UI组件库",
      description: "一套轻量级的React UI组件库，提供超过30个常用组件，完善的单元测试和文档。",
      tags: ["React", "Storybook", "Jest"],
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">项目展示</h1>
      
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">
        这里展示了我过去参与或主导的一些精选项目。
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map(project => (
          <div key={project.id} className="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-shadow">
            <div className="h-48 bg-gray-100 dark:bg-gray-800 flex items-center justify-center border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-400 dark:text-gray-500">项目截图占位</span>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 h-20 overflow-hidden text-ellipsis">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
