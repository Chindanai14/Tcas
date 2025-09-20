// src/app/admin/page.tsx
'use client'

import AdminDashboard from '@/components/AdminDashboard'

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-bold text-center text-indigo-800 mb-8">
          หน้าสำหรับอาจารย์
        </h1>
        <AdminDashboard />
      </div>
    </div>
  )
}