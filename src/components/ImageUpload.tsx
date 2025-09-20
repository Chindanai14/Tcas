// src/components/ImageUpload.tsx
'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { fileToBase64 } from '@/lib/utils'

interface ImageUploadProps {
  multiple?: boolean
  onUpload: (base64: string) => void
  onRemove?: (index: number) => void
  initialImage?: string
  initialImages?: string[]
  maxFiles?: number
  categoryName?: string
  disabled?: boolean
}

// ฟังก์ชันตรวจสอบการเปลี่ยนแปลงของ array
const areArraysEqual = (a: string[], b: string[]): boolean => {
  if (a.length !== b.length) return false
  return a.every((item, index) => item === b[index])
}

export default function ImageUpload({ 
  multiple = false, 
  onUpload, 
  onRemove,
  initialImage,
  initialImages = [],
  maxFiles = 10,
  categoryName = "รูปภาพ",
  disabled = false
}: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [images, setImages] = useState<string[]>([])
  const [uploadError, setUploadError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  // ใช้ useRef เพื่อติดตามค่าเริ่มต้นและป้องกัน infinite loop
  const initialImagesRef = useRef<string[]>(initialImages || [])
  const initialImageRef = useRef<string | undefined>(initialImage)
  const isInitialMount = useRef(true)

  // ตรวจสอบว่า initial values เปลี่ยนไปหรือไม่
  useEffect(() => {
    if (isInitialMount.current) {
      // ตั้งค่าเริ่มต้นเมื่อ component ถูก mount ครั้งแรก
      if (multiple) {
        setImages(initialImagesRef.current)
      } else if (initialImageRef.current) {
        setImages([initialImageRef.current])
      }
      isInitialMount.current = false
    } else {
      // เมื่อ initial values เปลี่ยนแปลงหลังจาก mount แล้ว
      if (multiple) {
        if (!areArraysEqual(images, initialImages || [])) {
          setImages(initialImages || [])
        }
      } else if (initialImage !== initialImageRef.current) {
        if (initialImage) {
          setImages([initialImage])
        } else {
          setImages([])
        }
        initialImageRef.current = initialImage
      }
    }
  }, [multiple, initialImage, initialImages, images])

  const processFiles = useCallback(async (files: FileList) => {
    // ตรวจสอบจำนวนไฟล์ที่อัปโหลด
    if (multiple && images.length + files.length > maxFiles) {
      setUploadError(`ไม่สามารถอัปโหลดได้เกิน ${maxFiles} ไฟล์`)
      return
    }

    if (!multiple && files.length > 1) {
      setUploadError('สามารถอัปโหลดได้เพียง 1 ไฟล์เท่านั้น')
      return
    }

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      
      // ตรวจสอบประเภทไฟล์
      if (!file.type.startsWith('image/')) {
        setUploadError('รองรับเฉพาะไฟล์ภาพ (PNG, JPG, JPEG, GIF)')
        continue
      }
      
      // ตรวจสอบขนาดไฟล์ (สูงสุด 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setUploadError('ขนาดไฟล์ไม่ควรเกิน 10MB')
        continue
      }

      try {
        const base64 = await fileToBase64(file)
        onUpload(base64)
        if (multiple) {
          setImages(prev => [...prev, base64])
        } else {
          setImages([base64])
        }
        setUploadError(null)
      } catch (error) {
        console.error('Error converting file to base64:', error)
        setUploadError('เกิดข้อผิดพลาดในการอัปโหลดไฟล์')
      }
    }
  }, [images, maxFiles, multiple, onUpload])

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    await processFiles(files)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }, [processFiles]) // เพิ่ม processFiles เป็น dependency

  const handleDrop = useCallback(async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    setUploadError(null)

    const files = e.dataTransfer.files
    if (!files) return

    await processFiles(files)
  }, [processFiles]) // เพิ่ม processFiles เป็น dependency

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleRemoveImage = useCallback((index: number) => {
    if (onRemove) {
      onRemove(index)
    }
    if (multiple) {
      setImages(prev => prev.filter((_, i) => i !== index))
    } else {
      setImages([])
    }
  }, [multiple, onRemove])

  const handleRemoveAll = useCallback(() => {
    if (multiple && onRemove) {
      // Call onRemove for each image
      images.forEach((_, index) => {
        if (onRemove) onRemove(index)
      })
    }
    setImages([])
  }, [images, multiple, onRemove])

  const handleClick = useCallback(() => {
    if (!disabled && fileInputRef.current) {
      fileInputRef.current.click()
    }
  }, [disabled])

  return (
    <div className="space-y-4">
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
          isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-gray-400'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        onDrop={disabled ? undefined : handleDrop}
        onDragOver={disabled ? undefined : handleDragOver}
        onDragLeave={disabled ? undefined : handleDragLeave}
        onClick={handleClick}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          multiple={multiple}
          className="hidden"
          disabled={disabled}
        />
        
        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
          <path
            d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        
        <div className="mt-2">
          <p className="text-sm text-gray-600">
            <span className="font-medium text-indigo-600">คลิกเพื่ออัปโหลด</span> หรือลากและวาง
          </p>
          <p className="text-xs text-gray-500">
            {multiple 
              ? `PNG, JPG, GIF สูงสุด ${maxFiles} ไฟล์ (ไฟล์ละไม่เกิน 10MB)` 
              : `PNG, JPG, GIF (ไม่เกิน 10MB)`}
          </p>
        </div>
      </div>

      {uploadError && (
        <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm">
          <span className="font-medium">ข้อผิดพลาด:</span> {uploadError}
        </div>
      )}

      {/* Display upload status */}
      {multiple && (
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>อัปโหลดแล้ว {images.length} รูปจาก {maxFiles} รูป</span>
          {images.length > 0 && (
            <button 
              type="button" 
              onClick={handleRemoveAll}
              className="text-red-600 hover:text-red-800 text-sm"
              disabled={disabled}
            >
              ลบทั้งหมด
            </button>
          )}
        </div>
      )}

      {/* Display uploaded images */}
      {images.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-medium text-gray-700 mb-2">{categoryName} ที่อัปโหลด:</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div key={index} className="relative group border rounded-lg overflow-hidden bg-gray-100">
                <div className="w-full h-32 relative">
                  <Image
                    src={image}
                    alt={`Uploaded ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  {multiple && (
                    <div className="absolute top-1 left-1 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      อันดับ {index + 1}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveImage(index)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label={`ลบรูปภาพที่ ${index + 1}`}
                  disabled={disabled}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="p-2 text-xs text-gray-600 truncate">
                  {multiple ? `ภาพที่ ${index + 1}` : 'ภาพหลัก'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}