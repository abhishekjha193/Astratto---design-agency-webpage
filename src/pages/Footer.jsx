import React from 'react'

const Footer = () => {
  return (
    <div className="w-[90%] mx-auto min-h-full border border-gray-200 rounded-2xl p-8 mb-10">
      <p className="text-center text-xs uppercase tracking-widest text-purple-500 mb-6">
        Open the door to forging your brand’s story
      </p>
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-semibold">
          Embark on a <span className="text-gray-400">Transformative</span>
        </h1>

        <h2 className="text-3xl font-semibold">
          Journey
        </h2>

        <h3 className="text-2xl font-semibold">
          <span className="text-orange-500">Shaping </span> 
          <div className='w-full flex justify-center hover:animate-spin'>
            <img className='w-30 m-5' src="https://astratto-puce.vercel.app/assets/18-BhMKr-cD.png" alt="" />
          </div>
          <span className="bg-yellow-400 text-white px-4 py-1 rounded-full">
            Your Brand’s Destiny
          </span>
        </h3>

        <h4 className="text-2xl font-semibold">
          Through Our
        </h4>

        <h4 className="text-2xl font-semibold text-purple-500">
          Dedicated Partnership
        </h4>

        <p className="text-sm text-gray-500 max-w-2xl mx-auto mt-4">
          Join us on a transforming journey to shape your brand’s destiny through
          our dedicated partnership, crafting a narrative that resonates.
        </p>
      </div>

      <div className="mt-10 pt-4 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500 gap-3">
        <span>Van Dorafio Creativita 23, 2021 – Mianno</span>
        <span>Privacy & Cookie Policy © 2026</span>
      </div>
     <br />
    </div>
  )
}

export default Footer
