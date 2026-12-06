import Footer from '@/components/CommonComponent/footer'
import Header from '@/components/CommonComponent/header'
import Navigation from '@/components/CommonComponent/navbar'
import CommonBanner from '@/components/CommonComponent/Common-Banner'
import TestimonialVideo from '@/components/OtherComponent/testimonial-video'
import TestimonialCard from '@/components/OtherComponent/testimonialCard'
import { BASE_URL } from '@/util/api'
import DownNavbar from '@/components/CommonComponent/DownNavbar'
async function getHomeData() {
  const res = await fetch(`${BASE_URL}testimonial/`,
     { cache: 'force-cache' }
    );
  if (!res.ok) {
    throw new Error('Failed to fetch FAQ data');
  }
  return res.json();
}
async function getBasicData() {
  const res = await fetch(`${BASE_URL}other/testimonials/`,
     { cache: 'force-cache' }
    );
  if (!res.ok) {
    throw new Error('Failed to fetch FAQ data');
  }
  return res.json();
}
export default async function TestimonialPage() {
  const testimonial = await getHomeData();
  const apidata=await getBasicData()
  return (
    <div>
      <Header />
      <DownNavbar />
      <Navigation />
      <CommonBanner 
        title={apidata.title} 
        description={apidata.body}  
        image={apidata.image} 
        btnlink={apidata.button_url} 
        btntext={apidata.button_text}
        image_alt={apidata.image_alt} 
      />
      <TestimonialCard props={testimonial.review} />
      <TestimonialVideo props={testimonial.clients_say_card} />
      <Footer />
    </div>
  )
}

