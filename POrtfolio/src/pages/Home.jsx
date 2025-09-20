import React from 'react'
import Navbar from '../components/Navbar'
import profileimg from '../assets/lllll.jpeg'
import fblogo from '../assets/facebook-brands-solid.svg'
import iglogo from '../assets/instagram-brands-solid-full.svg'
import Blog from './Blog'
import LoginForm from './Form'
function Home() {
  return (
    <div >
       <Navbar />
<div>
    <div className=' sm: p-[10px]  md:flex justify-center mt-[90px] cursor-pointer gap-[100px]'>
<div className='bg-[#e3e3e8] w-[400px] rounded-[30PX] h-[500px] text-center shadow '>
    <img src={profileimg} alt="" width={200} className=' ml-[100px] mt-[30px] rounded-[100px]' />
    <h2 className='text-[30px] font-bold text-[#000046] mt-[60px] '>Amazue Chimarijem </h2>
    <p className='font-bold text-[30px] text-[#000046] '>Web Developer</p>
    <div className='bg-[white] mt-[100px] overflow-hidden h-[43px] rounded-b-[30px]'>
       <div className='flex gap-[50px]'>  <span className=''>Follow On</span> <a href=""><img src={fblogo} alt="" className='w-[20px] ' /></a> <a href="https://www.instagram.com/chima_amazue/"><img src={iglogo} alt="" className='w-[20px] ' /></a></div>
    </div>
</div>
<div className='text-left'>
    <h2 className='text-[50px] font-bold text-[#000046]'>
        HELLO <br />
        EVERYONE
    </h2>
    <p className='text-[#000046] text-[30px]'>Here's what i am and what i do </p>
    <button className='w-[140px] h-[40px] rounded-[50px] bg-[#000046] text-[white] mt-[0px] mb-[20px] cursor-pointer active:bg-[#58589c]'>Resume</button> <button  className='w-[140px] h-[40px] rounded-[50px] border-gray-900 text-[#100f0f] mt-[10px] mb-[20px] cursor-pointer active:bg-[#9494ec82]'>Project</button>
    <p>I am a student of mountain top university ibafo ogun state <br />
    currently an intern in neo cloud technologies gwarinpa abuja <br />
    working as a front-end developer which i have been able to complete <br />
    multiple project which are available in <a href="#">Blog</a>
    </p>
 
</div>
    </div>
</div>
   <Blog />
   <LoginForm />
    </div> 
    
  )
}

export default Home
