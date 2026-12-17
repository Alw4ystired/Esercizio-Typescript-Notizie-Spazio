import { useEffect, useState } from 'react'

const useFetch = <T>(url: string) => {
  const [data, setData] = useState<T | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    const load = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const json: T = await response.json()
        setData(json)
      } catch (err) {
        // richiesta annullata: non è un vero errore
        if (controller.signal.aborted) return
        setError(err instanceof Error ? err.message : 'Errore sconosciuto')
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [url])

  return { data, isLoading, error }
}

export default useFetch