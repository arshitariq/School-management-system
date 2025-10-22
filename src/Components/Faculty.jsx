import React from 'react'
import { facultyData } from '../assets/assets'


const Faculty = () => {
  return (
    <div id='Faculty'>
      <h1 className='font-bold text-4xl text-center mt-20'>Dedicated Instructors</h1>

<div className="flex flex-wrap justify-center gap-12 mt-20">
        {facultyData.map((faculty, index) => (
          <div
            key={index}
            className="max-w-[450px] border shadow-lg rounded-2xl px-8 py-12 text-center bg-white hover:shadow-2xl transition-shadow"
          >
            <img
              className="w-40 h-40 rounded-full mx-auto mb-4 object-cover"
              src={faculty.img}
              alt={faculty.alt || faculty.name}
            />
            <h2 className="text-xl text-gray-700 font-semibold">
              {faculty.name}
            </h2>
            <p className="text-gray-500 mb-4 text-sm">{faculty.subject}</p>
                        <p className="text-gray-500 mb-4 text-sm">{faculty.bio}</p>

          </div>
        ))}
      </div>

    </div>
  )
}

export default Faculty
