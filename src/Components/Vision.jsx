import React from 'react'
import { assets } from "../assets/assets";

const Vision = () => {
  return (
    <div id='Vision'>
      <div>
        <h1  className='text-4xl font-bold text-center mt-20 md:mt-5'>Our Vision</h1>
        <p className='text-gray-400 text-center'>Inspiring Minds, Shaping Futures</p>
      </div>
     <section className='flex flex-col lg:flex-row md:flex-row items-center justify-between mt-20 py-16'>
      <div>
        <img src={assets.Vision} alt="" className='h-full' />
      </div>
      <div> 
        <h1 className='text-4xl text-center font-bold sm:mt-10' >Shaping Future Leaders</h1>
<p  className='max-w-3xl mt-5'>At our school, we believe education is more than just lessons — it’s about shaping confident, compassionate, and creative individuals.
Our vision is to build a nurturing environment where curiosity thrives, innovation grows, and every student feels valued.
We aim to prepare learners to lead with knowledge, empathy, and purpose in an ever-changing world.</p>
      </div>
      
     </section>
    </div>
  )
}

export default Vision
