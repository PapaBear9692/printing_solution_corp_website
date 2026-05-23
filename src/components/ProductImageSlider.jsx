'use client'

import { useState, useCallback, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function ProductImageSlider({ images, thumbnail, alt }) {
  const slides = []
  if (thumbnail && typeof thumbnail === 'object' && thumbnail.url) {
    slides.push(thumbnail)
  }
  if (Array.isArray(images)) {
    images.forEach((item) => {
      const img = typeof item === 'object' && item.image ? item.image : item
      if (img && typeof img === 'object' && img.url) {
        slides.push(img)
      }
    })
  }

  const [currentIndex, setCurrentIndex] = useState(0)
  const [touchStart, setTouchStart] = useState(null)
  const [touchEnd, setTouchEnd] = useState(null)

  const goTo = useCallback((index) => {
    setCurrentIndex(index)
  }, [])

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }, [slides.length])

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }, [slides.length])

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [goPrev, goNext])

  const minSwipeDistance = 50

  const onTouchStart = (e) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    if (distance > minSwipeDistance) goNext()
    if (distance < -minSwipeDistance) goPrev()
  }

  if (slides.length === 0) {
    return (
      <div className="w-full aspect-[4/3] rounded-xl bg-surface-elevated border border-surface-border flex items-center justify-center">
        <span className="text-4xl font-bold text-text-muted/20">{alt?.[0] || 'P'}</span>
      </div>
    )
  }

  return (
    <div
      className="relative w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${alt} image gallery`}
    >
      {/* Main Image */}
      <div
        className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-surface-elevated border border-surface-border"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {slides.map((slide, i) => (
          <img
            key={slide.id || slide.url || i}
            src={slide.url}
            alt={`${alt} - image ${i + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              i === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        ))}

        {/* Navigation Arrows */}
        {slides.length > 1 && (
          <>
            <button
              onClick={goPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-surface-border flex items-center justify-center shadow-sm hover:bg-white transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5 text-foreground" />
            </button>
            <button
              onClick={goNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-surface-border flex items-center justify-center shadow-sm hover:bg-white transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5 text-foreground" />
            </button>
          </>
        )}
      </div>

      {/* Dot Indicators */}
      {slides.length > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: i === currentIndex ? 28 : 8,
                backgroundColor:
                  i === currentIndex ? 'var(--secondary)' : 'var(--surface-border)',
              }}
              aria-label={`Go to image ${i + 1}`}
              aria-current={i === currentIndex ? 'true' : undefined}
            />
          ))}
        </div>
      )}

      {/* Thumbnail Strip */}
      {slides.length > 1 && (
        <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
          {slides.map((slide, i) => (
            <button
              key={slide.id || slide.url || i}
              onClick={() => goTo(i)}
              className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                i === currentIndex
                  ? 'border-secondary'
                  : 'border-transparent hover:border-surface-border'
              }`}
              aria-label={`View image ${i + 1}`}
            >
              <img
                src={slide.url}
                alt={`Thumbnail ${i + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
