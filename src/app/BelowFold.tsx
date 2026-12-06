import dynamic from "next/dynamic";
import { Suspense } from "react";
import Data from '@/components/Json/Data.json';
import Marketing from '@/components/Marketing';
import ContentSec from '@/components/Home/contentSect/contentSec';
import Choose from '@/components/Home/Choose';
import Revenue from '@/components/CommonComponent/revenue';
import ContentSec2 from '@/components/Home/contentSect2/contentSec2';
import ContentSec3 from '@/components/Home/contentSect3/contentSec3';
import EpmloyeeSection from '@/components/Home/epmloyeeSection';

// Loading components for better UX
const LoadingSkeleton = ({ height = "200px" }: { height?: string }) => (
  <div className="loading-skeleton w-full rounded-lg" style={{ height }} />
);

// Optimize dynamic imports with proper loading states
const Footer = dynamic(() => import("@/components/CommonComponent/footer"), {
  loading: () => <LoadingSkeleton height="400px" />
});

const Certificate = dynamic(() => import("@/components/Home/Certificate"), {
  loading: () => <LoadingSkeleton height="300px" />
});

const ValuedClients = dynamic(() => import("@/components/Home/ValuedClients"), {
  loading: () => <LoadingSkeleton height="250px" />
});

const ClientSays = dynamic(() => import("@/components/CommonComponent/clientSays"), {
  loading: () => <LoadingSkeleton height="350px" />
});

const Technique2 = dynamic(() => import('@/components/serviceComponent/Technique2'), {
  loading: () => <LoadingSkeleton height="350px" />
});

const ProvenResult = dynamic(() => import("@/components/Home/ProvenResult"), {
  loading: () => <LoadingSkeleton height="400px" />
});

const WebsiteReport = dynamic(() => import("@/components/OtherComponent/websiteReport"), {
  loading: () => <LoadingSkeleton height="300px" />
});

const EmpSlider = dynamic(() => import("@/components/CommonComponent/employees/page"), {
  loading: () => <LoadingSkeleton height="300px" />
});

const Faq1 = dynamic(() => import("@/components/Home/faqComp"), {
  loading: () => <LoadingSkeleton height="400px" />
});

const BlogNewsTabs = dynamic(() => import("@/components/CommonComponent/tabs"), {
  loading: () => <LoadingSkeleton height="500px" />
});

// The tabs display three cards per category. Keep every field they render,
// without serializing unused author biographies and category descriptions.
function homepageArticles(items?: any[]) {
  return items?.slice(0, 3).map((item) => ({
    blog_date: item.blog_date,
    image: item.image,
    image_alt: item.image_alt,
    title: item.title,
    summary: item.summary,
    slug_link: item.slug_link,
    category: item.category ? {
      name: item.category.name,
      category_slug: item.category.category_slug,
    } : item.category,
  }));
}

export default function OptimizedBelowFold({ apidata }: any) {
  return (
    <>
    
      <div className="below-fold-contain">
        <Suspense fallback={<LoadingSkeleton height="300px" />}>
          <Certificate />
        </Suspense>
      </div>
      
      <div className="below-fold-contain">
        <Suspense fallback={<LoadingSkeleton height="250px" />}>
          <ValuedClients Data={apidata?.valued_client[0]} />
        </Suspense>
      </div>
      
      <div className="below-fold-contain">
        <Marketing props={apidata?.aboutsection[0]} />
      </div>
      
      <div className="below-fold-contain">
        <Suspense fallback={<LoadingSkeleton height="350px" />}>
          <ClientSays props={apidata?.clients_say[0]} />
        </Suspense>
      </div>
      
      <div className="below-fold-contain">
        <ContentSec props={apidata?.Content_Section1} data={apidata?.Growth_Section[1]} />
      </div>
      
      <div className="below-fold-contain">
        <Choose props={apidata?.why_choose[0]} />
      </div>
      
      <div className="below-fold-contain">
        <Revenue props={Data.revenue} cards={Data.revenue.cards} />
      </div>
      
      {apidata?.Growth_Section[0] && (
        <div className="below-fold-contain">
          <Suspense fallback={<LoadingSkeleton height="350px" />}>
            <Technique2 props={apidata?.Growth_Section[0]} prioritizeFirstImage={false} />
          </Suspense>
        </div>
      )}
      
      <div className="below-fold-contain">
        <Suspense fallback={<LoadingSkeleton height="400px" />}>
          <ProvenResult provenResult={apidata?.proven_result} />
        </Suspense>
      </div>
      
      <div className="below-fold-contain">
        <Suspense fallback={<LoadingSkeleton height="300px" />}>
          <WebsiteReport />
        </Suspense>
      </div>
      
      <div className="below-fold-contain">
        <ContentSec2 props={apidata?.achieve_your_goal} />
      </div>
      
      <EpmloyeeSection />
      
      <div className="mb-8 lg:mb-20">
        <Suspense fallback={<LoadingSkeleton height="300px" />}>
          <EmpSlider emp_data={apidata?.ouremployees} />
        </Suspense>
      </div>
      
      <div className="below-fold-contain">
        <ContentSec3 />
      </div>
      
      <div className="below-fold-contain">
        <Suspense fallback={<LoadingSkeleton height="400px" />}>
          <Faq1 
            props={apidata?.marketing_agency} 
            title={"Frequently Asked Questions About Our Search Engine Marketing Company"} 
          />
        </Suspense>
      </div>
      
      <div className="below-fold-contain">
        <Suspense fallback={<LoadingSkeleton height="500px" />}>
          <BlogNewsTabs blogs={homepageArticles(apidata?.blog)} news={homepageArticles(apidata?.news)} />
        </Suspense>
      </div>
      
      <div className="below-fold-contain">
        <Suspense fallback={<LoadingSkeleton height="400px" />}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
}
