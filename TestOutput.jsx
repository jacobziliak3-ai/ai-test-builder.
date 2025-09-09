import React from 'react'
import jsPDF from 'jspdf'

function TestOutput({ text }) {
  const downloadPDF = () => {
    const doc = new jsPDF()
    doc.text(text, 10, 10)
    doc.save('test.pdf')
  }

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Generated Test</h2>
      <pre style={{ background: '#f4f4f4', padding: 10 }}>{text}</pre>
      <button onClick={downloadPDF}>Download as PDF</button>
    </div>
  )
}

export default TestOutput