import React from 'react'

const Subjects = () => {
  return (
    <div id='Subjects'>
      <div>
        <h1 className='text-4xl text-center font-bold'>Subjects We Offer</h1>
        <p className='text-gray-400 text-center'>Subjects That Shape Curious Minds</p>
      </div>
     <table className='min-w-full shadow-lg rounded-lg max-w-5xl mx-auto overflow-x-auto mt-20'>
<thead className='bg-amber-300 text-black w-full'>
    <tr>
        <th className='py-6 px-10 text-left text-lg border-2'>Subjects</th>
        <th className='py-6 px-10 text-left text-lg border-2'>Description</th>
    </tr>
</thead>

<tbody >
    <tr className='px-20 py-10'>
        <td className="py-4 px-6 font-semibold text-gray-800 border-2">Mathematics</td>
        <td className="py-4  px-6 font-semibold text-gray-800 border-2">Strengthens problem-solving and analytical thinking through engaging lessons and practical examples.</td>
    </tr>
      <tr>
        <td className="py-4 px-6 font-semibold text-gray-800">Science</td>
        <td className="py-4 px-6 font-semibold text-gray-800">Encourages curiosity and innovation by exploring the world of biology, chemistry, and physics.</td>
    </tr>
      <tr>
        <td className="py-4 px-6 font-semibold text-gray-800 border-2">English</td>
        <td className="py-4 px-6 font-semibold text-gray-800 border-2">Improves communication skills, vocabulary, and creative writing through interactive activities.</td>
    </tr>
      <tr>
        <td className="py-4 px-6 font-semibold text-gray-800">Computer Studies</td>
        <td className="py-4 px-6 font-semibold text-gray-800">Builds digital literacy, programming logic, and an understanding of modern technology.</td>
    </tr>
      <tr>
        <td className="py-4 px-6 font-semibold text-gray-800 border-2">Islamiyat / Ethics</td>
        <td className="py-4 px-6 font-semibold text-gray-800 border-2">Develops moral values, ethics, and a deeper understanding of faith and good character.</td>
    </tr>
      <tr>
        <td className="py-4 px-6 font-semibold text-gray-800">Social Studies</td>
        <td className="py-4 px-6 font-semibold text-gray-800">Expands awareness about history, geography, and the functioning of society.</td>
    </tr>
      <tr>
        <td className="py-4 px-6 font-semibold text-gray-800 border-2">Urdu</td>
        <td className="py-4 px-6 font-semibold text-gray-800 border-2">Enhances linguistic skills and appreciation for national literature and poetry.</td>
    </tr>
</tbody>
     </table>
    </div>
  )
}

export default Subjects
