// src/components/AdminDashboard.tsx
'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePortfolioStore } from '@/store/portfolioStore'
import type { Portfolio } from '@/lib/schema'

type SortField = 'firstName' | 'lastName' | 'gpa' | 'school'
type SortDirection = 'asc' | 'desc'

const getFieldValue = (p: Portfolio, field: SortField): string | number => {
  if (field === 'gpa') {
    return typeof p.gpa === 'number' ? p.gpa : 0
  }
  const v = (p as unknown as Record<string, unknown>)[field]
  return (v ?? '').toString().toLowerCase()
}

export default function AdminDashboard() {
  const portfolios = usePortfolioStore(state => state.portfolios)
  const removePortfolio = usePortfolioStore(state => state.removePortfolio)
  const [sortField, setSortField] = useState<SortField>('firstName')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')
  const [searchTerm, setSearchTerm] = useState('')

  const sortedPortfolios = useMemo(() => {
    const filtered = portfolios.filter(portfolio => {
      const hay = (
        `${portfolio.firstName} ${portfolio.lastName} ${portfolio.school} ${portfolio.selectedMajor} ${portfolio.province} ${portfolio.district} ${portfolio.faculty}`
      ).toLowerCase()
      return hay.includes(searchTerm.toLowerCase())
    })

    return filtered.sort((a, b) => {
      const aValue = getFieldValue(a, sortField)
      const bValue = getFieldValue(b, sortField)

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1
      return 0
    })
  }, [portfolios, sortField, sortDirection, searchTerm])

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const getSortIndicator = (field: SortField) => {
    if (sortField !== field) return null
    return sortDirection === 'asc' ? '↑' : '↓'
  }

  const handleDelete = (index: number) => {
    if (confirm('คุณแน่ใจว่าต้องการลบข้อมูลนี้?')) {
      removePortfolio(index)
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <Link href="/" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-2">← หน้าหลัก</Link>
          <h2 className="text-2xl font-semibold text-gray-900">รายชื่อผู้สมัคร</h2>
        </div>

        <div className="w-full md:w-1/3">
          <input
            type="text"
            placeholder="ค้นหาชื่อ, โรงเรียน, สาขา, จังหวัด, คณะ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-3 pr-4 py-2 border rounded-lg placeholder:text-gray-500 text-gray-900"
          />
        </div>
      </div>

      {portfolios.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <p className="text-gray-500">ยังไม่มีผู้สมัคร</p>
          <Link href="/" className="mt-4 inline-block text-indigo-600 hover:text-indigo-800">← กลับไปหน้าหลัก</Link>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-sm text-gray-700">รูป</th>
                  <th onClick={() => handleSort('firstName')} className="px-4 py-2 text-left text-sm text-gray-700 cursor-pointer">ชื่อ-สกุล {getSortIndicator('firstName')}</th>
                  <th onClick={() => handleSort('school')} className="px-4 py-2 text-left text-sm text-gray-700 cursor-pointer">โรงเรียน {getSortIndicator('school')}</th>
                  <th className="px-4 py-2 text-left text-sm text-gray-700">จังหวัด</th>
                  <th className="px-4 py-2 text-left text-sm text-gray-700">สาขาที่เลือก</th>
                  <th onClick={() => handleSort('gpa')} className="px-4 py-2 text-left text-sm text-gray-700 cursor-pointer">GPA {getSortIndicator('gpa')}</th>
                  <th className="px-4 py-2 text-right text-sm text-gray-700">การดำเนินการ</th>
                </tr>
              </thead>
              <tbody>
                {sortedPortfolios.map((portfolio, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 align-top">
                      {portfolio.studentImage ? (
                        <div className="h-10 w-10 relative rounded-full overflow-hidden">
                          <Image src={portfolio.studentImage} alt="Student" fill className="object-cover" />
                        </div>
                      ) : (
                        <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center text-sm text-gray-700">
                          {portfolio.firstName?.charAt(0)}{portfolio.lastName?.charAt(0)}
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-3 align-top text-sm text-gray-900">{portfolio.title} {portfolio.firstName} {portfolio.lastName}</td>
                    <td className="px-4 py-3 align-top text-sm text-gray-900">{portfolio.school}</td>
                    <td className="px-4 py-3 align-top text-sm text-gray-900">{portfolio.province}</td>
                    <td className="px-4 py-3 align-top text-sm text-gray-900">{portfolio.selectedMajor}</td>
                    <td className="px-4 py-3 align-top text-sm text-gray-900">{portfolio.gpa}</td>

                    <td className="px-4 py-3 align-top text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link href={`/admin/student/${index}`} className="px-3 py-1 text-sm bg-white border rounded text-indigo-600 hover:bg-indigo-50">ดู</Link>
                        <Link href={`/admin/student/${index}/edit`} className="px-3 py-1 text-sm bg-white border rounded text-yellow-700 hover:bg-yellow-50">แก้ไข</Link>
                        <button onClick={() => handleDelete(index)} className="px-3 py-1 text-sm bg-white border rounded text-red-600 hover:bg-red-50">ลบ</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
