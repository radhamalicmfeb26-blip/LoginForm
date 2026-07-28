import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h1>LoginForm</h1>
        
        <form>
          <p>
            <lable>Email</lable>
            <input type="email" placeholder='Enter email' />

          </p>
          <lable>Password</lable>
          <input type="password" placeholder='Enter password' />

          <lable>
            <input type='checkbox '/>
            Remember me
          </lable>
          <button type="submit"></button>
          

        </form>
      </div>

      
    </>
  )
}

export default App
