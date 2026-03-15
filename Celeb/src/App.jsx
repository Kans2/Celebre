import { useState } from 'react'
import './App.css'
import Gallery from './Components/Gallery';
function App() {
  const [count, setCount] = useState(0);

  return (
      <>
        <div>
          <Gallery/>
        </div>
      </>
  )
}

export default App
