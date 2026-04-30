export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">联系方式</h1>
      
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">
        欢迎通过以下方式与我取得联系。无论是技术交流、项目合作还是其他机会，我都非常乐意与你沟通。
      </p>

      <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-800">
        <div className="space-y-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center border border-gray-200 dark:border-gray-700 mr-4 shadow-sm">
              <span className="text-xl">📧</span>
            </div>
            <div>
              <p className="text-sm text-gray-500">电子邮箱</p>
              <a href="mailto:liu885419@gmail.com" className="text-lg font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                liu885419@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-10 border-t border-gray-200 dark:border-gray-800">
          <h3 className="text-xl font-bold mb-4">留言板</h3>
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">姓名</label>
              <input type="text" id="name" className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="你的名字" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">邮箱</label>
              <input type="email" id="email" className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="your@email.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1">内容</label>
              <textarea id="message" rows={4} className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="你想对我说什么？"></textarea>
            </div>
            <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
              发送消息 (模拟)
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
