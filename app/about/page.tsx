import Link from "next/link";

export default function About() {
  return (
    <main className="max-w-3xl mx-auto p-8 mt-10">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">
          О приложении
        </h1>
        <div className="space-y-4 text-gray-600 text-lg">
          <p>
            Это учебное приложение по дисциплине <span className="font-semibold text-gray-900">«Web-технологии»</span>.
          </p>
          <p>
            Приложение разработано с использованием современного фреймворка <span className="font-semibold text-blue-600">Next.js</span>.
          </p>
        </div>
        
        <Link 
          href="/" 
          className="inline-block mt-8 text-blue-600 hover:text-blue-800 font-medium hover:underline"
        >
          ← Вернуться на главную
        </Link>
      </div>
    </main>
  );
}