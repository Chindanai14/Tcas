// src/lib/schema.ts
import { z } from 'zod'

export const portfolioSchema = z.object({
  title: z.string().optional(),
  firstName: z.string().min(1, 'กรุณากรอกชื่อ'),
  lastName: z.string().min(1, 'กรุณากรอกนามสกุล'),
  address: z.string().min(1, 'กรุณากรอกที่อยู่'),
  phone: z.string()
    .min(1, 'กรุณากรอกหมายเลขโทรศัพท์')
    .regex(/^[0-9]+$/, 'หมายเลขโทรศัพท์ต้องเป็นตัวเลขเท่านั้น')
    .min(10, 'หมายเลขโทรศัพท์ต้องมีอย่างน้อย 10 หลัก')
    .max(10, 'หมายเลขโทรศัพท์ต้องไม่เกิน 10 หลัก'),
  school: z.string().min(1, 'กรุณากรอกโรงเรียน'),
  collegeName: z.string().optional(), // ชื่อวิทยาลัย (ถ้ามี)
  faculty: z.string().optional(), // คณะ
  province: z.string().min(1, 'กรุณากรอกจังหวัด'),
  district: z.string().min(1, 'กรุณากรอกอำเภอ'),
  subdistrict: z.string().min(1, 'กรุณากรอกตำบล'),
  postalCode: z.string()
    .regex(/^[0-9]{5}$/, 'รหัสไปรษณีย์ต้องเป็นตัวเลข 5 หลัก'),
  gpa: z.number()
    .min(0, 'GPA ต้องไม่ต่ำกว่า 0')
    .max(4.00, 'GPA ต้องไม่เกิน 4.00')
    .optional()
    .or(z.literal('')),
  talents: z.string().optional(),
  reason: z.string().min(1, 'กรุณากรอกเหตุผลในการสมัคร'),
  selectedMajor: z.string().min(1, 'กรุณาเลือกสาขา'),
  university: z.string().min(1, 'กรุณาเลือกมหาวิทยาลัย'),
  studentImage: z.string().min(1, "จำเป็นต้องอัปโหลดรูปภาพนักศึกษา"),
  activities: z.array(z.string()).max(10, "ไม่สามารถอัปโหลดรูปกิจกรรมได้เกิน 10 รูป"),
  awards: z.array(z.string()).max(10, "ไม่สามารถอัปโหลดรูปรางวัลได้เกิน 10 รูป"),
  works: z.array(z.string()).max(10, "ไม่สามารถอัปโหลดรูปผลงานได้เกิน 10 รูป"),
})

export type Portfolio = z.infer<typeof portfolioSchema>
