import React from 'react'

const Test = () => {
  return (
    <div style={{ padding: '20px', background: '#f0f0f0', margin: '20px' }}>
      <h1>✅ React is Working!</h1>
      <p>If you can see this, React is properly loaded.</p>
      <p>Current time: {new Date().toLocaleString()}</p>
    </div>
  )
}

export default Test