import { useEffect, useRef } from 'react'

function computeProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  if (maxScroll <= 0) return 0
  return Math.min(1, Math.max(0, window.scrollY / maxScroll))
}

function useScrollProgress() {
  const progressRef = useRef(0)

  useEffect(() => {
    const update = () => {
      progressRef.current = computeProgress()
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return progressRef
}

export default useScrollProgress
