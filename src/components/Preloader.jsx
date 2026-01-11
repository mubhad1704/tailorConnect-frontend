import React from 'react'

function Preloader() {
  return (
    <div className='w-full h-screen bg-[#FEFCFF] flex justify-center items-center'>
      <img src="preloader.gif" alt="preloader" />
      {/* <video 
        src="tailor360.mp4" 
        autoPlay 
        loop 
        muted 
        className="w-full object-contain"
      /> */}
    </div>
  )
}

export default Preloader
