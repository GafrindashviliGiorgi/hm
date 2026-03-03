import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import About from './routs/About'

function Home() {
  return (
    <div className="underThings">
      <h1 className='WelcomeText'>Welcome to the Home page</h1>
      <button className='getButton'>Get in Touch</button>
    </div>
  )
}

function HowItWorks() {
  return <h1>How It Works Page</h1>
}

function Server() {
  return <h1>Server Page</h1>
}

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <div className="imageAndName">
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAsf55fGkhhK1yEYI3puWvk2fGFjyHEA01eg&s" alt="profile" className="profileImage"/>
          <h1 className="name">1FasterUI</h1>
        </div>

        <ul className='ulThings'>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/how-it-works">How it Works</Link></li>
          <li><Link to="/server">Server</Link></li>
        </ul>

        <div className="Sings">
          <a href="#" className='Singin'>Sing in</a>
          <button className='SingUpB'>Sing up</button>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/server" element={<Server />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App