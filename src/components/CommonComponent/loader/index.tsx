import React from 'react'

const Loader = () => {
  return (
    <div className='w-full bg-white h-screen flex justify-center items-center'>
      <div className=''>
        <video 
          src="/images/W3era%20Logo%20Intro%20GIF.mp4" 
          height={700} 
          width={700} 
          autoPlay 
          loop 
          muted
          preload="none"
          playsInline
        />
      </div>
    </div>
  )
}

export default Loader
