// src/components/StudentForm.tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { portfolioSchema } from '@/lib/schema'
import { usePortfolioStore } from '@/store/portfolioStore'
import ImageUpload from './ImageUpload'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { compressImage } from '@/lib/utils'

type FormData = z.infer<typeof portfolioSchema>

interface StudentFormProps {
  isEdit?: boolean
  initialData?: FormData
  index?: number
}

export default function StudentForm({ isEdit = false, initialData, index }: StudentFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const addPortfolio = usePortfolioStore(state => state.addPortfolio)
  const updatePortfolio = usePortfolioStore(state => state.updatePortfolio)
  const router = useRouter()

  const { register, handleSubmit, formState: { errors }, setValue, watch, reset } = useForm<FormData>({
    resolver: zodResolver(portfolioSchema),
    defaultValues: initialData ?? {
      title: '',
      firstName: '',
      lastName: '',
      address: '',
      phone: '',
      school: '',
      collegeName: '',
      faculty: '',
      province: '',
      district: '',
      subdistrict: '',
      postalCode: '',
      gpa: 0,
      talents: '',
      reason: '',
      selectedMajor: '',
      university: '',
      studentImage: '',
      activities: [],
      awards: [],
      works: []
    }
  })

  // When editing, reset to initial data
  useEffect(() => {
    if (initialData) reset(initialData)
  }, [initialData, reset])

  const onSubmit = (data: FormData) => {
    setIsSubmitting(true)
    if (isEdit && typeof index === 'number') {
      updatePortfolio(index, data)
      setTimeout(() => {
        setIsSubmitting(false)
        alert('แก้ไขข้อมูลสำเร็จ')
        router.push('/admin')
      }, 700)
    } else {
      addPortfolio(data)
      setTimeout(() => {
        setIsSubmitting(false)
        alert('ส่งข้อมูลสำเร็จ! ขอบคุณที่สมัคร')
        router.push('/admin')
      }, 700)
    }
  }

  // IMAGE HELPERS
  // studentImage: single image only
  const addSingleImage = async (base64: string) => {
    // บีบอัดภาพก่อนบันทึก
    const compressedImage = await compressImage(base64);
    setValue('studentImage', compressedImage)
  }

  // multiple images for category fields
  const addMultipleToField = async (field: 'activities' | 'awards' | 'works', base64: string) => {
    // บีบอัดภาพก่อนบันทึก
    const compressedImage = await compressImage(base64);
    const current = (watch(field) || []) as string[]
    setValue(field, [...current, compressedImage])
  }

  // remove a specific image from a category
  const removeImageFromField = (field: 'activities' | 'awards' | 'works', idx: number) => {
    const current = (watch(field) || []) as string[]
    const next = current.filter((_, i) => i !== idx)
    setValue(field, next)
  }

  // remove only student main image AND automatically clear all category images
  const removeStudentImage = () => {
    setValue('studentImage', '')
    // Clear all categories automatically so their "อันดับ" และรูปย่อยหายไปโดยไม่ต้องกดลบเอง
    setValue('activities', [])
    setValue('awards', [])
    setValue('works', [])
  }

  // WATCHERS (for counts & previews)
  const studentImage = watch('studentImage') as string | undefined
  const activities = (watch('activities') || []) as string[]
  const awards = (watch('awards') || []) as string[]
  const works = (watch('works') || []) as string[]

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Top Nav */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/admin" className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded">← กลับหน้ารายชื่อ</Link>
          <Link href="/" className="px-3 py-1 bg-gray-50 text-gray-800 rounded">กลับหน้าหลัก</Link>
        </div>
      </div>

      {/* Personal */}
      <div className="border-b border-gray-200 pb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">ข้อมูลส่วนตัว</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1">คำนำหน้า</label>
            <select {...register('title')} className="w-full px-4 py-2 border rounded-lg text-gray-900">
              <option value="">เลือกคำนำหน้า</option>
              <option value="นาย">นาย</option>
              <option value="นางสาว">นางสาว</option>
              <option value="นาง">นาง</option>
            </select>
            {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1">ชื่อ</label>
            <input {...register('firstName')} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="กรอกชื่อจริง" />
            {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1">นามสกุล</label>
            <input {...register('lastName')} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="กรอกนามสกุล" />
            {errors.lastName && <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1">โทรศัพท์</label>
            <input {...register('phone')} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="0xxxxxxxxx" />
            {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1">GPA</label>
            <input type="number" step="0.01" {...register('gpa', { valueAsNumber: true })} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="เช่น 3.50" />
            {errors.gpa && <p className="mt-1 text-sm text-red-600">{errors.gpa.message}</p>}
          </div>
        </div>
      </div>

      {/* Address */}
      <div className="border-b border-gray-200 pb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">ที่อยู่ / จังหวัด</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1">ที่อยู่</label>
            <input {...register('address')} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="บ้าน/หมู่/ซอย/ถนน" />
            {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1">รหัสไปรษณีย์</label>
            <input {...register('postalCode')} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="เช่น 10220" />
            {errors.postalCode && <p className="mt-1 text-sm text-red-600">{errors.postalCode.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1">จังหวัด</label>
            <input {...register('province')} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="เช่น กรุงเทพมหานคร" />
            {errors.province && <p className="mt-1 text-sm text-red-600">{errors.province.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1">อำเภอ</label>
            <input {...register('district')} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="เช่น เขต/อำเภอ" />
            {errors.district && <p className="mt-1 text-sm text-red-600">{errors.district.message}</p>}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-900 mb-1">ตำบล</label>
            <input {...register('subdistrict')} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="เช่น ตำบล" />
            {errors.subdistrict && <p className="mt-1 text-sm text-red-600">{errors.subdistrict.message}</p>}
          </div>
        </div>
      </div>

      {/* Institution */}
      <div className="border-b border-gray-200 pb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">ข้อมูลสถานศึกษา</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1">โรงเรียน</label>
            <input {...register('school')} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="ชื่อโรงเรียน" />
            {errors.school && <p className="mt-1 text-sm text-red-600">{errors.school.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1">ชื่อวิทยาลัย (ถ้ามี)</label>
            <input {...register('collegeName')} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="ชื่อวิทยาลัย" />
            {errors.collegeName && <p className="mt-1 text-sm text-red-600">{errors.collegeName.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1">คณะ</label>
            <input {...register('faculty')} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="เช่น คณะวิทยาศาสตร์" />
            {errors.faculty && <p className="mt-1 text-sm text-red-600">{errors.faculty.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1">มหาวิทยาลัยที่สมัคร</label>
            <input {...register('university')} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="ชื่อมหาวิทยาลัย" />
            {errors.university && <p className="mt-1 text-sm text-red-600">{errors.university.message}</p>}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-900 mb-1">สาขาที่เลือก</label>
            <input {...register('selectedMajor')} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="เช่น สาขาวิทยาการคอมพิวเตอร์" />
            {errors.selectedMajor && <p className="mt-1 text-sm text-red-600">{errors.selectedMajor.message}</p>}
          </div>
        </div>
      </div>

      {/* IMAGES SECTION */}
      <div className="border-b border-gray-200 pb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">รูปภาพและผลงาน</h2>

        {/* Student Image (single) */}
        <div className="mb-8 p-4 bg-white rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-baseline gap-3">
              <label className="block text-lg font-semibold text-gray-900">รูปนักศึกษา</label>
              <span className="text-sm text-gray-600">({studentImage ? 1 : 0} รูป)</span>
            </div>
            <span className="text-xs text-gray-600 italic bg-indigo-50 px-2 py-1 rounded">หมวด: รูปประจำตัว (จำเป็นต้องมี)</span>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-3">
              รูปภาพต้องเป็นภาพปัจจุบัน ไม่เกิน 6 เดือน เป็นภาพหน้าตรง เห็นใบชัดเจน ไม่สวมหมวกหรือแว่นตาดำ
              ขนาดไฟล์ไม่เกิน 10MB ชนิดไฟล์ PNG, JPG, หรือ GIF
            </p>
            
            <ImageUpload 
              multiple={false} 
              onUpload={addSingleImage}
              categoryName="รูปนักศึกษา"
              initialImage={studentImage}
            />
          </div>
          
          {errors.studentImage && <p className="mt-2 text-sm text-red-600 bg-red-50 p-2 rounded-lg">{errors.studentImage.message}</p>}

          {studentImage && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-md font-medium text-gray-900 mb-3">รูปนักศึกษา</h3>
              <div className="flex items-start gap-4">
                <div className="w-32 h-40 relative rounded overflow-hidden border-2 border-indigo-300">
                  <Image src={studentImage} alt="student-preview" fill className="object-cover" unoptimized />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-900">รูปนักศึกษา (ภาพหลัก)</div>
                  <button
                    type="button"
                    onClick={removeStudentImage}
                    className="mt-3 px-3 py-1 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200 transition-colors"
                  >
                    ลบรูปภาพ
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Activities */}
        <div className="mb-8 p-4 bg-white rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-baseline gap-3">
              <label className="block text-lg font-semibold text-gray-900">รูปภาพกิจกรรม</label>
              <span className="text-sm text-gray-600">({activities.length} รูป)</span>
            </div>
            <span className="text-xs text-gray-600 italic bg-green-50 px-2 py-1 rounded">หมวด: กิจกรรม (อัปโหลดได้สูงสุด 10 รูป)</span>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-3">
              อัปโหลดภาพที่เกี่ยวข้องกับกิจกรรมต่างๆ ที่เคยเข้าร่วม เช่น กิจกรรมอาสา กิจกรรม club กิจกรรมด้านสังคม
              ภาพควรแสดงถึงบทบาทและการมีส่วนร่วมของคุณในกิจกรรมนั้นๆ
            </p>
            
            <ImageUpload 
              multiple 
              onUpload={(base64) => addMultipleToField('activities', base64)}
              onRemove={(index) => removeImageFromField('activities', index)}
              initialImages={activities}
              maxFiles={10}
              categoryName="กิจกรรม"
              disabled={!studentImage}
            />
          </div>

          {activities.length > 0 && (
            <div className="mt-6">
              <h3 className="text-md font-medium text-gray-900 mb-3">ภาพกิจกรรมที่อัปโหลด</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {activities.map((a, i) => (
                  <div key={i} className="relative group border rounded-lg overflow-hidden bg-gray-100">
                    <div className="w-full h-32 relative">
                      <Image src={a} alt={`activity-${i+1}`} fill className="object-cover" unoptimized />
                      <div className="absolute top-1 left-1 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        อันดับ {i + 1}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeImageFromField('activities', i)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label={`ลบกิจกรรม ${i + 1}`}
                    >
                      ×
                    </button>
                    <div className="p-2 text-xs text-gray-600 text-center">
                      กิจกรรม #{i+1}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Awards */}
        <div className="mb-8 p-4 bg-white rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-baseline gap-3">
              <label className="block text-lg font-semibold text-gray-900">รูปภาพรางวัล</label>
              <span className="text-sm text-gray-600">({awards.length} รูป)</span>
            </div>
            <span className="text-xs text-gray-600 italic bg-yellow-50 px-2 py-1 rounded">หมวด: รางวัล (อัปโหลดได้สูงสุด 10 รูป)</span>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-3">
              อัปโหลดภาพที่เกี่ยวข้องกับรางวัลต่างๆ ที่เคยได้รับ เช่น เกียรติบัตร รางวัลการแข่งขัน
              ภาพควรแสดงรายละเอียดของรางวัลและชื่อผู้ได้รับรางวัลอย่างชัดเจน
            </p>
            
            <ImageUpload 
              multiple 
              onUpload={(base64) => addMultipleToField('awards', base64)}
              onRemove={(index) => removeImageFromField('awards', index)}
              initialImages={awards}
              maxFiles={10}
              categoryName="รางวัล"
              disabled={!studentImage}
            />
          </div>

          {awards.length > 0 && (
            <div className="mt-6">
              <h3 className="text-md font-medium text-gray-900 mb-3">ภาพรางวัลที่อัปโหลด</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {awards.map((a, i) => (
                  <div key={i} className="relative group border rounded-lg overflow-hidden bg-gray-100">
                    <div className="w-full h-32 relative">
                      <Image src={a} alt={`award-${i+1}`} fill className="object-cover" unoptimized />
                      <div className="absolute top-1 left-1 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        อันดับ {i + 1}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeImageFromField('awards', i)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label={`ลบรางวัล ${i + 1}`}
                    >
                      ×
                    </button>
                    <div className="p-2 text-xs text-gray-600 text-center">
                      รางวัล #{i+1}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Works */}
        <div className="mb-8 p-4 bg-white rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-baseline gap-3">
              <label className="block text-lg font-semibold text-gray-900">รูปภาพผลงาน</label>
              <span className="text-sm text-gray-600">({works.length} รูป)</span>
            </div>
            <span className="text-xs text-gray-600 italic bg-purple-50 px-2 py-1 rounded">หมวด: ผลงาน (อัปโหลดได้สูงสุด 10 รูป)</span>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-3">
              อัปโหลดภาพที่เกี่ยวข้องกับผลงานต่างๆ ที่เคยสร้าง เช่น โครงงาน ศิลปะ การเขียนโปรแกรม
              ภาพควรแสดงผลงานได้อย่างชัดเจนและสมบูรณ์
            </p>
            
            <ImageUpload 
              multiple 
              onUpload={(base64) => addMultipleToField('works', base64)}
              onRemove={(index) => removeImageFromField('works', index)}
              initialImages={works}
              maxFiles={10}
              categoryName="ผลงาน"
              disabled={!studentImage}
            />
          </div>

          {works.length > 0 && (
            <div className="mt-6">
              <h3 className="text-md font-medium text-gray-900 mb-3">ภาพผลงานที่อัปโหลด</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {works.map((a, i) => (
                  <div key={i} className="relative group border rounded-lg overflow-hidden bg-gray-100">
                    <div className="w-full h-32 relative">
                      <Image src={a} alt={`work-${i+1}`} fill className="object-cover" unoptimized />
                      <div className="absolute top-1 left-1 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        อันดับ {i + 1}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeImageFromField('works', i)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label={`ลบผลงาน ${i + 1}`}
                    >
                      ×
                    </button>
                    <div className="p-2 text-xs text-gray-600 text-center">
                      ผลงาน #{i+1}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Additional info */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">ข้อมูลเพิ่มเติม</h2>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-900 mb-1">ความสามารถพิเศษ</label>
          <textarea {...register('talents')} rows={3} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="เช่น เล่นดนตรี วาดภาพ กีฬา ฯลฯ" />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-900 mb-1">เหตุผลที่เลือกสาขาวิชา</label>
          <textarea {...register('reason')} rows={3} className="w-full px-4 py-2 border rounded-lg placeholder-gray-300 text-gray-900" placeholder="บอกเหตุผลที่สนใจสาขานี้" />
          {errors.reason && <p className="mt-1 text-sm text-red-600">{errors.reason.message}</p>}
        </div>
      </div>

      <div>
        <button type="submit" disabled={isSubmitting} className={`w-full py-3 text-white font-semibold rounded-lg ${isSubmitting ? 'bg-gray-400' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
          {isSubmitting ? 'กำลังบันทึก...' : (isEdit ? 'บันทึกการแก้ไข' : 'ส่งแบบฟอร์ม')}
        </button>
      </div>
    </form>
  )
}