import { useEffect, useState } from 'react'

export default function App() {
  const [msg, setMsg] = useState('loading...')

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json())
      .then((d) => setMsg(d.status))
      .catch((e) => setMsg(`error: ${e.message}`))
  }, [])

  return (
    <div style={{ fontFamily: 'system-ui', padding: '2rem' }}>
      <h1>Frontend</h1>
      <p>Backend says: <strong>{msg}</strong></p>
    </div>
  )
}
