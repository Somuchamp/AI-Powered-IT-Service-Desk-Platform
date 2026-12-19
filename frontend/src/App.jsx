import { useState, useEffect } from 'react'

function App() {

  const [message, setMessage] = useState("")

  useEffect(() => {
    fetch("http://localhost:8000/")
      .then(response => response.json())
      .then(data => setMessage(data.message))
      .catch(error => console.log(error))
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-blue-600">
        AI IT Service Desk
      </h1>

      <p className="mt-2 text-gray-600">
        {message}
      </p>
    </div>
  )
}

export default App