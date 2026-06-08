import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Posts from './Components/Posts'
import handleAddPost from './Components/handleAddPost'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <button onClick={() => handleAddPost("Nowy post", "wawdadada")}>
        Dodaj post post wyświelta się w konsoli.
      </button>
      <Posts />
    </>
  )
}

export default App
