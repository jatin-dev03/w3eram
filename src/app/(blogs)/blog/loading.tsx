import Footer from '@/components/CommonComponent/footer'
import DownNavbar from '@/components/CommonComponent/DownNavbar'
import Header from '@/components/CommonComponent/header'
import Navbar from '@/components/CommonComponent/navbar'

const FEATURED_SIDEBAR_CARD_COUNT = 4
const LATEST_CARD_COUNT = 6

function SkeletonBlock({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-xl bg-slate-200/80 ${className}`} />
}

export default function Loading() {
  return (
    <div>
      <Header />
      <DownNavbar />
      <Navbar />

      <div className="w-full bg-[#DFF1F9] px-4 py-12">
        <div className="mx-auto flex min-h-[40vh] max-w-208 flex-col items-center justify-center gap-4 text-center">
          <SkeletonBlock className="h-5 w-40" />
          <SkeletonBlock className="h-12 w-full max-w-152" />
          <SkeletonBlock className="h-5 w-full max-w-176" />
          <SkeletonBlock className="h-12 w-full max-w-md" />
        </div>
      </div>

      <div className="mx-auto mb-8 w-full px-4 py-5 lg:mb-32 lg:w-[95%] 2xl:w-[80%]">
        <div className="mb-8 flex items-center gap-3">
          <SkeletonBlock className="h-4 w-16" />
          <SkeletonBlock className="h-4 w-6" />
          <SkeletonBlock className="h-4 w-24" />
        </div>

        <div className="mb-6">
          <SkeletonBlock className="h-12 w-56" />
        </div>

        <div className="flex flex-col gap-5 lg:flex-row">
          <div className="rounded-lg border border-slate-200 bg-white p-4 lg:w-[45%] 2xl:w-[55%]">
            <SkeletonBlock className="h-[320px] w-full" />
            <div className="mt-8 space-y-4">
              <SkeletonBlock className="h-8 w-full" />
              <SkeletonBlock className="h-5 w-40" />
              <SkeletonBlock className="h-5 w-full" />
              <SkeletonBlock className="h-5 w-[90%]" />
              <SkeletonBlock className="h-5 w-[82%]" />
            </div>
          </div>

          <div className="flex gap-4 flex-wrap lg:w-[45%]">
            {Array.from({ length: FEATURED_SIDEBAR_CARD_COUNT }).map((_, index) => (
              <div key={index} className="w-full rounded-lg border border-slate-200 bg-white p-4 sm:w-[48%]">
                <SkeletonBlock className="h-40 w-full" />
                <div className="mt-5 space-y-3">
                  <SkeletonBlock className="h-6 w-full" />
                  <SkeletonBlock className="h-5 w-28" />
                  <SkeletonBlock className="h-4 w-32" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <SkeletonBlock className="mb-6 h-10 w-48" />
          <div className="flex flex-wrap gap-3">
            {Array.from({ length: LATEST_CARD_COUNT }).map((_, index) => (
              <div key={index} className="w-full xl:w-[49%]">
                <div className="flex flex-col gap-4 border-b border-slate-200 bg-white p-4 sm:flex-row">
                  <SkeletonBlock className="h-[175px] w-full sm:w-[300px] xl:min-w-[328px]" />
                  <div className="flex-1 space-y-4 py-2">
                    <SkeletonBlock className="h-7 w-full" />
                    <SkeletonBlock className="h-5 w-36" />
                    <SkeletonBlock className="h-4 w-32" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
