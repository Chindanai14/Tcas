// src/components/StudentDetail.tsx
'use client'

import { usePortfolioStore } from '@/store/portfolioStore'
import Link from 'next/link'
import Image from 'next/image'

interface StudentDetailProps {
  id: string
}

export default function StudentDetail({ id }: StudentDetailProps) {
  const portfolios = usePortfolioStore(state => state.portfolios)
  const portfolio = portfolios[parseInt(id)]

  if (!portfolio) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <p className="text-gray-500">ไม่พบข้อมูลนักศึกษา</p>
        <Link href="/admin" className="mt-4 inline-block text-indigo-600 hover:text-indigo-800">
          ← กลับไปหน้ารายชื่อ
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="px-6 py-4 bg-indigo-700 text-white">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">รายละเอียด Portfolio</h1>
          <div className="flex items-center gap-2">
            <Link href="/admin" className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded">← กลับ</Link>
            <Link href={`/admin/student/${id}/edit`} className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded">แก้ไข</Link>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Student Image and Basic Info */}
          <div className="md:w-1/3">
            <div className="bg-gray-50 rounded-lg p-4">
              {portfolio.studentImage ? (
                <div className="w-full h-64 relative rounded overflow-hidden">
                  <Image src={portfolio.studentImage} alt="Student" fill className="object-cover" />
                </div>
              ) : (
                <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500">ไม่มีรูปภาพ</span>
                </div>
              )}

              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {portfolio.title} {portfolio.firstName} {portfolio.lastName}
              </h2>

              <div className="space-y-2 text-sm text-gray-900">
                <p><span className="font-medium">โรงเรียน:</span> {portfolio.school}</p>
                {portfolio.collegeName && <p><span className="font-medium">วิทยาลัย:</span> {portfolio.collegeName}</p>}
                {portfolio.faculty && <p><span className="font-medium">คณะ:</span> {portfolio.faculty}</p>}
                <p><span className="font-medium">GPA:</span> {portfolio.gpa}</p>
                <p><span className="font-medium">โทรศัพท์:</span> {portfolio.phone}</p>
                <p><span className="font-medium">ที่อยู่:</span> {portfolio.address}</p>
                <p><span className="font-medium">ตำบล/อำเภอ/จังหวัด:</span> {portfolio.subdistrict} / {portfolio.district} / {portfolio.province}</p>
                <p><span className="font-medium">รหัสไปรษณีย์:</span> {portfolio.postalCode}</p>
                <p><span className="font-medium">สาขาที่เลือก:</span> {portfolio.selectedMajor}</p>
                <p><span className="font-medium">มหาวิทยาลัย:</span> {portfolio.university}</p>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="md:w-2/3 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">ความสามารถพิเศษ</h3>
              <div className="bg-gray-50 rounded-lg p-4 text-gray-900">
                <p>{portfolio.talents || 'ไม่มีข้อมูล'}</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">เหตุผลในการสมัครเข้าเรียน</h3>
              <div className="bg-gray-50 rounded-lg p-4 text-gray-900">
                <p>{portfolio.reason || 'ไม่มีข้อมูล'}</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">กิจกรรม / รางวัล / ผลงาน</h3>
              <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                <div>
                  <p className="font-medium text-gray-900">กิจกรรม</p>
                  {portfolio.activities?.length ? portfolio.activities.map((a, i) => (
                    <div key={i} className="inline-block mr-2 mb-2">
                      <div className="w-36 h-24 relative rounded overflow-hidden border">
                        <Image src={a} alt={`activity-${i}`} fill className="object-cover" />
                      </div>
                      <div className="text-xs text-gray-700 mt-1">กิจกรรม #{i+1}</div>
                    </div>
                  )) : <p className="text-gray-700">ไม่มีข้อมูล</p>}
                </div>

                <div>
                  <p className="font-medium text-gray-900">รางวัล</p>
                  {portfolio.awards?.length ? portfolio.awards.map((a, i) => (
                    <div key={i} className="inline-block mr-2 mb-2">
                      <div className="w-36 h-24 relative rounded overflow-hidden border">
                        <Image src={a} alt={`award-${i}`} fill className="object-cover" />
                      </div>
                      <div className="text-xs text-gray-700 mt-1">รางวัล #{i+1}</div>
                    </div>
                  )) : <p className="text-gray-700">ไม่มีข้อมูล</p>}
                </div>

                <div>
                  <p className="font-medium text-gray-900">ผลงาน</p>
                  {portfolio.works?.length ? portfolio.works.map((a, i) => (
                    <div key={i} className="inline-block mr-2 mb-2">
                      <div className="w-36 h-24 relative rounded overflow-hidden border">
                        <Image src={a} alt={`work-${i}`} fill className="object-cover" />
                      </div>
                      <div className="text-xs text-gray-700 mt-1">ผลงาน #{i+1}</div>
                    </div>
                  )) : <p className="text-gray-700">ไม่มีข้อมูล</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
