import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { MyRoutes } from './routers/routes'


function App() {

  return (
    <div>
      <h1 className="title"> 🎥 Peliculas</h1>
      <MyRoutes />
    </div>
  )
}

export default App
