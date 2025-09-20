// src/app/page.tsx
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center text-indigo-800 mb-2">
          TCAS69 Portfolio
        </h1>
        <p className="text-gray-600 text-center mb-8">
          ระบบสมัคร Portfolio สำหรับ TCAS69
        </p>
        
        <div className="flex flex-col gap-4">
          <Link 
            href="/apply" 
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-lg text-center transition-colors"
          >
            สมัคร Portfolio
          </Link>
          
          <Link 
            href="/admin" 
            className="bg-indigo-100 hover:bg-indigo-200 text-indigo-800 font-medium py-3 px-4 rounded-lg text-center transition-colors"
          >
            หน้าสำหรับอาจารย์
          </Link>
        </div>
      </div>
    </div>
  )
}