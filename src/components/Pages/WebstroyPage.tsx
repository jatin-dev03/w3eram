'use client'

import React, { useEffect, useState } from 'react'
import Stories from '@/components/OtherComponent/stories'
import CommonBanner from '@/components/CommonComponent/Common-Banner'


const WebStories = ({data , data_others}:any) => {
 
  return (
    <>
   
   {
    <div className='overflow-y-auto'>
      <CommonBanner title={data_others?.title || ''} description={data_others?.body || ''}
      />
      <Stories props={data || []} />
    </div>
      }
    </>
  )
}

export default WebStories