import { useState, useEffect } from 'react'
import './App.css'

interface HealthResponse {
  status: string;
  timestamp: string;
  service: string;
}

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHealth = async() => {
      try {
        const res = await fetch('http://localhost:3000/health');
        if (!res.ok) throw new Error(`http ${res.status}`);
        const data = await res.json();
        setHealth(data);
      } catch (err:any){
        setError(err.message || 'failed to fetch')
      }
    }
    fetchHealth();
  },[])

  return (
    <>
    <h2>HEALTH STUFF!</h2>
    <section style={{marginTop:'1rem'}}>
       {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        {!error && !health && <p>Loading...</p>}
      {health && (
        <pre>
          {JSON.stringify(health, null, 2)}
        </pre>
      )
      }
    </section>
    </>
  )
}

export default App
