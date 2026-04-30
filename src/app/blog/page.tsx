import Link from "next/link";

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: "如何从零开始搭建个人网站",
      date: "2024-05-01",
      excerpt: "本文将带你了解如何使用 Next.js 和 Tailwind CSS 从零开始搭建一个高性能的个人博客和作品集网站。",
    },
    {
      id: 2,
      title: "前端性能优化实践指南",
      date: "2024-04-15",
      excerpt: "探讨在现代Web应用开发中，如何通过代码分割、懒加载、缓存策略等手段提升页面的加载速度和用户体验。",
    },
    {
      id: 3,
      title: "深入理解 React Hooks",
      date: "2024-03-20",
      excerpt: "React Hooks 极大地改变了我们编写组件的方式，本文将深入剖析 useState、useEffect 等常用 Hook 的实现原理与最佳实践。",
    },
    {
      id: 4,
      title: "我的 2023 年终总结",
      date: "2023-12-31",
      excerpt: "回顾过去一年的技术成长、阅读清单和生活感悟，并对新的一年做出规划。",
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">文章列表</h1>
      
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">
        这里是我分享技术心得、生活感悟的地方。（文章内容为占位数据）
      </p>

      <div className="space-y-8">
        {posts.map(post => (
          <article key={post.id} className="border-b border-gray-200 dark:border-gray-800 pb-8 last:border-0">
            <time className="text-sm text-gray-500 mb-2 block">{post.date}</time>
            <h2 className="text-2xl font-bold mb-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">
              {post.title}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {post.excerpt}
            </p>
            <button className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              阅读全文 &rarr;
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
