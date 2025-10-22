import React from 'react'
import { assets } from '../assets/assets'
const Footer = () => {
  return (
    <div id='Footer' className='mt-20 bg-amber-300'>
      <div className='flex flex-col'>
<img src={assets.logo} alt="" className='w-36' />

<p className='text-center'>© 2025 Hospital Management System | All Rights Reserved</p>
      <h1 className='text-2xl text-black text-center mt-10'>Quick Links</h1>
      <div className='content flex justify-center gap-5 mt-5'>
<a href="#">Home</a>
        <a href="#">Admission </a>
        <a href="#"> Faculty  </a>
        <a href="#">
          Vision
        </a>
        <a href="#">
          Subjects
        </a>
      </div>

      </div>
    </div>
  )
}

export default Footer
