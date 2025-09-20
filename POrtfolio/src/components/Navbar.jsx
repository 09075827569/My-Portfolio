import React from 'react'
import Hamburger from 'hamburger-react'

function Navbar() {
  return (
    <div className='flex justify-center '>
      
      <ul className='sm: hidden md:flex gap-[200px] pt-[30px] text-[20px] p-[]20px'>
        <li><a href="#">Home</a></li>
         <li><a href="#">About</a></li>
          <li><a href="#">Contact</a></li>
           <li><a href="#">Blog</a></li>
           
      </ul>
        <div className=' md:hidden sm: flex-1/12 '><Hamburger /></div>
    </div>
  )
}

export default Navbar
