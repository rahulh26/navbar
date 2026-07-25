import React from 'react'
import './App.css'
import { useState} from 'react'
import {X,Menu} from "lucide-react"


const App = () => {
  const[menuOpen,setMenuOpen]=useState(false)
  return (
    <div className=''>
      <nav className='h-20 flex justify-around items-center text-white bg-red-500 '>
        <h1 className='flex font-bold text-3xl px-5'>LOGO</h1>
        {
        menuOpen && (
          <ul className=' md:flex gap-20 text-xl px-10 hidden '>
          <li>home</li>
          <li>about</li>
          <li>services</li>
          <li>contact</li>
        </ul>
        )
      }
        
        <div className=' flex ' onClick={() => setMenuOpen(!menuOpen)}>
          {
            menuOpen ? <X/>: <Menu/>
        }
        </div>
      </nav>
      {/* <nav className='h-10'>
        {
          menuOpen && (
          
          <ul className=' flex flex-col  gap-20 text-xl px-10 '>
            <li>home</li>
            <li>about</li>
            <li>services</li>
            <li>contact</li>
          </ul>

          )
        }
      </nav> */}

    </div>
  )
}

export default App