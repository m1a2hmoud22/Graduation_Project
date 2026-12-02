import { useCallback, useEffect, useState } from 'react'

// Runs an async loader and tracks data / error / loading. Call reload() to refetch.
export default function useFetch(loader, deps = []) {
  const [state, setState] = useState({ data: null, error: '', loading: true })
  const [tick, setTick] = useState(0)
  useEffect(() => {
    let alive = true
    setState((s) => ({ ...s, loading: true, error: '' }))
    loader().then(
      (data) => alive && setState({ data, error: '', loading: false }),
      (err) => alive && setState({ data: null, error: err.message, loading: false }),
    )
    return () => { alive = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick])
  const reload = useCallback(() => setTick((t) => t + 1), [])
  return { ...state, reload }
}
