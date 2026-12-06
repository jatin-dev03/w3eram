import React from 'react'
import Image from 'next/image';
const ClientsCount = () => {
  return (
    <div>
        <div className="flex -ml-3">
                      <Image
                        src={'/images/6k1.webp'}
                        alt={'W3 Era Client Icon 1'}
                        height={34}
                        width={34}
                        className="ml-3"
                      />
                      <Image
                        src={'/images/6k2.webp'}
                        alt={'W3 Era Client Icon 2'}
                        height={34}
                        width={34}
                        className="-ml-3"
                      />
                      <Image
                        src={'/images/6k3.webp'}
                        alt={'W3 Era Client Icon 3'}
                        height={34}
                        width={34}
                        className="-ml-3"
                      />
                      <Image
                        src={'/images/6k4.webp'}
                        alt={'W3 Era Client Icon 4'}
                        height={34}
                        width={34}
                        className="-ml-3"
                      />
                      <div className="w-[34px] h-[34px] rounded-full border-2 flex justify-center items-center text-[14px] -ml-3 border-white bg-pinkdarker text-white">
                        <span>10K+</span>
                      </div>
                    </div>
    </div>
  )
}

export default ClientsCount