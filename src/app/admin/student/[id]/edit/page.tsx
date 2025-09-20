// src/app/admin/student/[id]/edit/page.tsx
'use client'

import { useParams } from 'next/navigation'
import StudentForm from '@/components/StudentForm'
import { usePortfolioStore } from '@/store/portfolioStore'
import Link from 'next/link'

export default function EditStudentPage() {
  const params = useParams()
  const id = params.id as string
  const index = parseInt(id)
  const portfolios = usePortfolioStore(state => state.portfolios)
  const portfolio = portfolios[index]

  if (!portfolio) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-500">ไม่พบข้อมูลนักศึกษา</p>
            <Link href="/admin" className="mt-4 inline-block text-indigo-600 hover:text-indigo-800">
              ← กลับไปหน้ารายชื่อ
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link href={`/admin/student/${id}`} className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-4">← กลับไปหน้ารายละเอียด</Link>

        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
          <h1 className="text-3xl font-bold text-center text-indigo-800 mb-2">แก้ไขข้อมูล Portfolio</h1>
          <p className="text-gray-600 text-center mb-8">แก้ไขข้อมูลให้ครบถ้วนและถูกต้อง</p>

          <StudentForm isEdit initialData={portfolio} index={index} />
        </div>
      </div>
    </div>
  )
}
