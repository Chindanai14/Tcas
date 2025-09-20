// src/app/admin/student/[id]/page.tsx
'use client'

import { useParams } from 'next/navigation'
import StudentDetail from '@/components/StudentDetail'
import Link from 'next/link'
import { usePortfolioStore } from '@/store/portfolioStore'

export default function ViewStudentPage() {
  const params = useParams()
  const id = params.id as string
  const index = parseInt(id)
  const portfolios = usePortfolioStore(state => state.portfolios)
  const portfolio = portfolios[index]

  // ถ้าไม่มีข้อมูล แสดงข้อความและปุ่มกลับ
  if (!portfolio) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-500">ไม่พบข้อมูลนักศึกษา</p>
            <Link href="/admin" className="mt-4 inline-block text-indigo-600 hover:text-indigo-800">← กลับไปหน้ารายชื่อ</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* ปุ่มกลับอยู่ข้างนอก ไม่ถูก cover ด้วย element อื่น */}
        <div className="mb-4">
          <Link href="/admin" className="inline-flex items-center text-indigo-600 hover:text-indigo-800">← กลับไปหน้ารายชื่อ</Link>
        </div>

        <StudentDetail id={id} />
      </div>
    </div>
  )
}
