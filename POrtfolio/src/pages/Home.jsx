import React from 'react'
import Navbar from '../components/Navbar'
import profileimg from '../assets/lllll.jpeg'
import fblogo from '../assets/facebook-brands-solid.svg'
import iglogo from '../assets/instagram-brands-solid-full.svg'

function Home() {
  return (
    <div >
       <Navbar />
<div>
    <div className=' sm: p-[10px]  md:flex justify-center mt-[90px] cursor-pointer gap-[100px] '>
<div className='sm:shadow-xl p-[10px] md: bg-[#e3e3e8]  w-[300px] flex-col mb-[40px] items-center rounded-[30PX] h-[500px] text-center shadow-xl shadow-black/50 lg:w-[400px]'>
    <img src={profileimg} alt="" width={200} className=' lg:ml-[100px] mt-[30px] rounded-[100px] md: ml-[53px]' />
    <h2 className='text-[30px] font-bold text-[#000046] mt-[60px] '>Amazue Chimarijem </h2>
    <p className='font-bold text-[30px] text-[#000046] sm: mb-[140px] '>Web Developer</p>
  
</div>
<div className='text-left md: p-[20px]'>
    <h2 className='text-[50px] font-bold text-[#000046]'>
        HELLO <br />
        EVERYONE
    </h2>
    <p className='text-[#000046] text-[30px]'>Here's what i am and what i do </p>
   <div className='sm: flex gap-1'> <button className='w-[140px] h-[40px] rounded-[50px] bg-[#000046] text-[white] mt-[8px] mb-[20px] cursor-pointer active:bg-[#58589c]'>Resume</button> <button  className='w-[140px] h-[40px] rounded-[50px] border-gray-900 text-[#100f0f] mt-[10px] mb-[20px] cursor-pointer active:bg-[#9494ec82]'>Project</button></div>
    <p>I am a student of mountain top university ibafo ogun state <br />
    currently an intern in neo cloud technologies gwarinpa abuja <br />
    working as a front-end developer which i have been able to complete <br />
    multiple project which are available in <a href="#">Blog</a>
    </p>
 
</div>
    </div>
</div>

   
    </div> 
    
  )
}

export default Home
