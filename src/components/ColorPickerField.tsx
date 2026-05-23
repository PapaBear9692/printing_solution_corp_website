'use client'

import React, { useMemo } from 'react'
import { useField } from '@payloadcms/ui'
import type { TextFieldClientProps } from 'payload'

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '')
  const bigint = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16)
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  }
}

function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('')
}

function parseColor(val: string | undefined | null) {
  const fallback = { hex: '#000000', a: 1, r: 0, g: 0, b: 0 }
  if (!val) return fallback

  const trimmed = val.trim()

  // Hex
  if (trimmed.startsWith('#')) {
    const rgb = hexToRgb(trimmed)
    return { hex: rgbToHex(rgb.r, rgb.g, rgb.b), a: 1, ...rgb }
  }

  // rgba
  const rgbaMatch = trimmed.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)/)
  if (rgbaMatch) {
    const r = parseInt(rgbaMatch[1], 10)
    const g = parseInt(rgbaMatch[2], 10)
    const b = parseInt(rgbaMatch[3], 10)
    const a = rgbaMatch[4] !== undefined ? parseFloat(rgbaMatch[4]) : 1
    return { hex: rgbToHex(r, g, b), a, r, g, b }
  }

  return fallback
}

export function ColorPickerField(props: TextFieldClientProps) {
  const { path, field } = props
  const { value, setValue, showError, errorMessage } = useField<string>({
    path,
  })

  const color = useMemo(() => parseColor(value), [value])

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const hex = e.target.value
    if (color.a < 1) {
      const rgb = hexToRgb(hex)
      setValue(`rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${color.a})`)
    } else {
      setValue(hex)
    }
  }

  const handleAlphaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const a = parseFloat(e.target.value)
    if (a >= 1) {
      setValue(color.hex)
    } else {
      setValue(`rgba(${color.r}, ${color.g}, ${color.b}, ${a})`)
    }
  }

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value)
  }

  return (
    <div className="field-type text">
      <label className="field-label">{field.label as string}</label>
      <div
        style={{
          display: 'flex',
          gap: '1rem',
          alignItems: 'center',
          flexWrap: 'wrap',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '3rem',
            height: '3rem',
            borderRadius: '0.375rem',
            overflow: 'hidden',
            border: '1px solid var(--theme-elevation-150)',
          }}
        >
          <input
            type="color"
            value={color.hex}
            onChange={handleColorChange}
            style={{
              position: 'absolute',
              inset: '-0.5rem',
              width: 'calc(100% + 1rem)',
              height: 'calc(100% + 1rem)',
              padding: 0,
              border: 'none',
              cursor: 'pointer',
            }}
          />
        </div>

        <div style={{ flex: 1, minWidth: '8rem' }}>
          <label
            style={{
              fontSize: '0.75rem',
              display: 'block',
              marginBottom: '0.25rem',
              color: 'var(--theme-elevation-800)',
            }}
          >
            Opacity: {Math.round(color.a * 100)}%
          </label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={color.a}
            onChange={handleAlphaChange}
            style={{ width: '100%' }}
          />
        </div>

        <input
          type="text"
          value={value || ''}
          onChange={handleTextChange}
          className="input"
          style={{ width: '14rem' }}
          placeholder="#0a1628 or rgba(10,22,40,1)"
        />
      </div>

      {field.admin?.description && (
        <div
          className="field-description"
          style={{ marginTop: '0.5rem' }}
        >
          {field.admin.description as string}
        </div>
      )}

      {showError && (
        <div className="error-message" style={{ marginTop: '0.5rem' }}>
          {errorMessage}
        </div>
      )}
    </div>
  )
}
