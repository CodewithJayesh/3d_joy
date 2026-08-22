import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import useScrollProgress from '../../hooks/useScrollProgress'

describe('useScrollProgress Hook', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true })
    Object.defineProperty(window, 'innerHeight', { value: 1000, writable: true })
    Object.defineProperty(document.documentElement, 'scrollHeight', { value: 2000, writable: true })
  })

  it('returns a ref with initial progress 0', () => {
    const { result } = renderHook(() => useScrollProgress())
    expect(result.current.current).toBe(0)
  })

  it('updates progress on scroll event', () => {
    const { result } = renderHook(() => useScrollProgress())

    act(() => {
      window.scrollY = 500 // 500 / (2000 - 1000) = 0.5
      window.dispatchEvent(new Event('scroll'))
    })

    expect(result.current.current).toBe(0.5)
  })

  it('clamps progress between 0 and 1', () => {
    const { result } = renderHook(() => useScrollProgress())

    act(() => {
      window.scrollY = 1500 // exceeds max scroll (1000)
      window.dispatchEvent(new Event('scroll'))
    })

    expect(result.current.current).toBe(1)
  })

  it('returns 0 when maxScroll is 0 or negative', () => {
    document.documentElement.scrollHeight = 800
    window.innerHeight = 1000 // maxScroll = -200 <= 0

    const { result } = renderHook(() => useScrollProgress())
    expect(result.current.current).toBe(0)
  })

  it('cleans up scroll and resize listeners on unmount', () => {
    const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener')
    const { unmount } = renderHook(() => useScrollProgress())

    unmount()
    expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function))
    expect(removeEventListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function))
  })
})
