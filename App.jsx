import React, { useState } from 'react'
import TestOutput from './components/TestOutput'

function App() {
  const [prompt, setPrompt] = useState('')
  const [test, setTest] = useState('')
  const [loading, setLoading] = useState(false)

  const generateTest = async () => {
    setLoading(true)
    const res = await fetch('http://localhost:5000/api/generate-test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    })
    const data = await res.json()
    setTest(data.test)
    setLoading(false)
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 20, maxWidth: 800, margin: 'auto' }}>
      <h1>AI Test Builder</h1>
      <textarea
        rows="4"
        style={{ width: '100%', marginBottom: 10 }}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your test prompt..."
      />
      <button onClick={generateTest} disabled={loading}>
        {loading ? 'Generating...' : 'Generate Test'}
      </button>
      {test && <TestOutput text={test} />}
    </div>
  )
}

export default App