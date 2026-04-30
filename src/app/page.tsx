import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col items-center text-center">
      <div className="mb-8 relative">
        <div className="w-32 h-32 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center overflow-hidden border-4 border-white dark:border-gray-900 shadow-lg relative">
          <Image 
            src="/avatar.png"
            alt="我的头像"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 128px, 128px"
            priority
          />
        </div>
      </div>
      
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
        你好，我是<span className="text-blue-600 dark:text-blue-400">刘昊煜</span>
      </h1>
      
      <p className="mt-4 text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10">
        欢迎来到我的世界
      </p>
      
      <div className="flex gap-4 justify-center">
        <Link 
          href="/projects" 
          className="rounded-full px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
        >
          查看项目
        </Link>
        <Link 
          href="/contact" 
          className="rounded-full px-8 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100 font-medium transition-colors"
        >
          联系我
        </Link>
      </div>
    </div>
  );
}
