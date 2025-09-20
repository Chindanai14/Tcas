// src/app/apply/page.tsx
'use client'

import StudentForm from '@/components/StudentForm'

export default function ApplyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
          <h1 className="text-3xl font-bold text-center text-indigo-800 mb-2">
            แบบฟอร์มสมัคร Portfolio TCAS69
          </h1>
          <p className="text-gray-600 text-center mb-8">
            กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้อง
          </p>
          
          <StudentForm />
        </div>
      </div>
    </div>
  )
}