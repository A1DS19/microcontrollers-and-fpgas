import { useEffect, useState } from 'react'

const key = 'benchbook.courses.v1'

export function useProgress() {
  const [progress, set] = useState<string[]>([])
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    function read() {
      try {
        const data = JSON.parse(localStorage.getItem(key) ?? '[]')
        if (!Array.isArray(data) || data.some((id) => typeof id !== 'string')) throw Error()
        set(data)
      } catch {
        setFailed(true)
      }
    }
    read()
    window.addEventListener('storage', read)
    window.addEventListener('pageshow', read)
    return () => {
      window.removeEventListener('storage', read)
      window.removeEventListener('pageshow', read)
    }
  }, [])
  function toggle(id: string) {
    const next = progress.includes(id)
      ? progress.filter((course) => course !== id)
      : [...progress, id]
    set(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      setFailed(true)
    }
  }
  return { progress, toggle, failed }
}
