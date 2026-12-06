'use client'
import React from 'react'
import Image from 'next/image'
import Button from '@/components/CommonComponent/button'
import { StyledWrapper } from '@/components/Styled'
import { usePathname } from 'next/navigation'

const Index = ({ title, description, image, btnlink, btntext, image_alt, status = 'false' }: any) => {
  const path = usePathname()

  return (
    <section className="w-full bg-gradient-to-b from-[#F8FCFF] to-white border-b border-slate-200/80">
      <div className="mx-auto w-full px-4 sm:px-6 xl:w-[95%] 2xl:w-[80%] py-10 sm:py-12 lg:py-14">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-12">
          <div className={`${image || status === 'true' ? 'lg:w-7/12' : 'lg:w-9/12'} w-full flex flex-col gap-4`}>
            <h1 className="text-[30px] sm:text-[40px] lg:text-[46px] leading-[1.14] tracking-[-0.02em] font-extrabold text-[#333333] text-balance">
              {title}
            </h1>
            {description && (
              <StyledWrapper>
                <div
                  className="text-[#535353] text-base sm:text-lg leading-relaxed max-w-[65ch]"
                  dangerouslySetInnerHTML={{ __html: description }}
                />
              </StyledWrapper>
            )}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              {path === "/career/" ? (
                <Button href="mailto:hr@w3era.com" content={'Email Us'} />
              ) : (
                <Button href={'/get-a-free-quote'} content={'Get a Free Quote'} />
              )}
              {btntext && btnlink && (
                btnlink.includes('tel:') ? (
                  <Button href={btnlink} content={btntext} />
                ) : (
                  <Button href={`/${btnlink.replace(/^\/+/, '')}`} content={btntext} />
                )
              )}
            </div>
          </div>

          {image && (
            <div className="w-full lg:w-5/12 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[480px] rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-[0_10px_30px_rgba(16,14,46,0.05)] p-3">
                <Image
                  src={image}
                  loading="lazy"
                  height={405}
                  width={513}
                  alt={image_alt || title || ''}
                  className="w-full h-auto rounded-xl object-contain"
                />
              </div>
            </div>
          )}

          {!image && status == 'true' && title && (
            <div className="w-full lg:w-5/12 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                { label: 'Access the data', value: '$302,010', sub: 'in client revenue' },
                { label: 'Accelerate ROI with', value: '1+ BILLION', sub: 'marketing data points' },
                { label: 'Expert-led tactics', value: '7,839,684', sub: 'in client leads' },
                { label: 'Dedicated team', value: '115+', sub: 'digital specialists' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[#1090D0]/20 bg-[#F1F8FC] p-4"
                >
                  <p className="text-xs font-medium text-[#045E8B]">{stat.label}</p>
                  <p className="text-2xl font-extrabold text-[#1090D0] mt-1 tabular-nums">{stat.value}</p>
                  <p className="text-xs text-[#535353] mt-0.5">{stat.sub}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Index
