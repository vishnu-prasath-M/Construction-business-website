import { useEffect, useState } from 'react'

type Props = { end: number; duration?: number }
export default function CountUp({ end, duration = 1200 }: Props) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    const start = performance.now()
    let raf = 0
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / duration)
      setVal(Math.floor(p * end))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [end, duration])
  return <span>{val}</span>
}
