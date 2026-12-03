import Link from "next/link";

export default function Home() {
  return (
    <main className="max-w-4xl mx-auto p-8 mt-10">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-10 text-center">
        <h1 className="text-4xl font-extrabold text-blue-600 mb-4">
          Web-технологии
        </h1>
        <p className="text-xl text-gray-700 mb-2">
          Обзорная работа по Next.js
        </p>
        <p className="text-gray-500 mb-8 max-w-lg mx-auto">
          Разработка современных веб-приложений с использованием React и Next.js.
        </p>
        
        <nav className="flex justify-center gap-4">
          <Link 
            href="/about" 
            className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium rounded-lg transition-colors"
          >
            О приложении
          </Link>
          <Link 
            href="/products" 
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-md"
          >
            Перейти к товарам
          </Link>
        </nav>
      </div>
    </main>
  );
}