export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t dark:border-gray-800 mt-auto">
      <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8 flex justify-center items-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          &copy; {new Date().getFullYear()} 刘昊煜. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
