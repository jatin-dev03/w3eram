import { BASE_URL } from '@/util/api';
import Footer from '@/components/CommonComponent/footer';
import Header from '@/components/CommonComponent/header';
import Navigation from '@/components/CommonComponent/navbar';
import DownNavbar from '@/components/CommonComponent/DownNavbar';
import Revenue from '@/components/CommonComponent/revenue';
import CustomerChoose from '@/components/CommonComponent/CustomerChoose';
import CaseStudyContent from '@/components/OtherComponent/Casestudycontent';
import Data from '@/components/Json/Data.json'
import Card from '@/components/case-studyComponent/cards'
import {StyledWrapper} from '@/components/Styled'
import Link from 'next/link'
import Button from '@/components/CommonComponent/button'

async function getHomeData() {
  const res = await fetch(`${BASE_URL}case-study/`,
    { cache: 'force-cache' }
    );
  if (!res.ok) {
    throw new Error('Failed to fetch FAQ data');
  }
  return res.json();
}
async function getBasicData() {
  const res = await fetch(`${BASE_URL}other/case-study/`,
    { cache: 'force-cache' }
    );
  if (!res.ok) {
    throw new Error('Failed to fetch FAQ data');
  }
  return res.json();
}
export default async function CaseStudyPage() {
  const [caseStudyData, otherData] = await Promise.all([
    getHomeData(),
    getBasicData(),
  ]);
  return (
    <div>
      <Header />
      <DownNavbar />
      <Navigation />
        <div  className='bg-lightblue bg-[url("/case-study/case-study-bg.webp")] flex justify-center  w-full  h-fit py-4   bg-center bg-no-repeat'>
            <div className='mx-auto xl:w-[95%]  2xl:w-[80%] px-6 flex justify-center '>
              <div className='flex justify-between items-center py-4 md:py-10 gap-7'>
                <div className={`lg:w-1/2 flex flex-col  gap-6`}>
                  <h1 className=' leading-none  text-white xl:leading-[55px] font-bold '>{otherData?.banner_title}</h1>
                  {/* <StyledWrapper> */}
                    <div className="text-white! justify-content" dangerouslySetInnerHTML={{ __html: otherData?.banner_desc }} >
                    </div>
                  {/* </StyledWrapper> */}
                  <div className='flex flex-wrap justify-center md:justify-start sm:gap-5'>
                    <Button href={'/get-a-free-quote'} content={'Get a Free Quote'}></Button>
                    {/* {
                      btntext && btnlink && (
                        btnlink.includes('tel:') ? (
                          <a href={btnlink}>
                            <Button content={btntext}></Button>
                          </a>
                        ) : 
                        (
                          <Link href={`/${btnlink}`}>
                            <Button content={btntext}></Button>
                          </Link>
                        )
                      )
                    } */}
                  </div>
                </div>
                
              </div>
            </div>
          </div>
        {caseStudyData.case_study?.map((section: any, index: number) => (<Card  key={index} props={section}/>)) }
      {/* <CaseStudyContent props={caseStudyData} /> */}
      <div className="w-full mx-auto xl:w-[95%]  2xl:w-[80%] flex flex-col gap-4 px-6 xl:px-2 py-12">
        {caseStudyData.content_1 && caseStudyData.content_1[0] && (
          <div
            className="text-homegrey text-[18px]"
            dangerouslySetInnerHTML={{ __html: caseStudyData.content_1[0].description }}
          />
        )}
      </div>
      {/* <Revenue props={Data.revenue} cards={Data.revenue.cards} /> */}
      {/* <CustomerChoose /> */}
      <Footer />
    </div>
  );
}

