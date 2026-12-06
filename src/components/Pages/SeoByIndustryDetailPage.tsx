'use client'
import React from 'react'
import {StyledWrapper} from '@/components/Styled'
const Page = ({data}:any) => {
  return (
    <> 
  {
    <div>
      <div className='py-12 xl:w-[95%]  2xl:w-[75%] px-6 mx-auto'>
        <StyledWrapper>
            <div className='text-homeblack leading-tight'>
              <div  dangerouslySetInnerHTML={{ __html: data?.body || '' }} className='h-fit'></div>
            </div>
        </StyledWrapper>
      </div>
    </div>
     }
    </>
  )
}
export default Page
