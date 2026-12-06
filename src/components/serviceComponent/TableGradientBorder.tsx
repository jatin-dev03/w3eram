"use client"
import Button from "@/components/CommonComponent/button"
import { useState, useEffect } from "react"

// Helper function to parse HTML content
const parseHtmlContent = (htmlString: string) => {
  // For simple text extraction
  const div = document.createElement("div")
  div.innerHTML = htmlString
  return div.textContent || div.innerText || ""
}

const PricingTable = ({ data }: any) => {
  const [packages, setPackages] = useState<string[]>([])
  const [features, setFeatures] = useState<any[]>([])

  useEffect(() => {
    if (!data || !data.pricing_features) return

    // Extract unique package titles
    const uniquePackages = new Set<string>()
    data.pricing_features.forEach((feature: any) => {
      feature.pricing_cards.forEach((card: any) => {
        uniquePackages.add(card.title)
      })
    })
    setPackages(Array.from(uniquePackages))

    // Organize features
    setFeatures(data.pricing_features)
  }, [data])

  // Find card content for a specific feature and package
  const findCardContent = (feature: any, packageTitle: string) => {
    const card = feature.pricing_cards.find((card: any) => card.title.toLowerCase() === packageTitle.toLowerCase())
    return card ? card.content : ""
  }

  // Check if a package has a link
  const hasLink = (feature: any, packageTitle: string) => {
    const card = feature.pricing_cards.find((card: any) => card.title.toLowerCase() === packageTitle.toLowerCase())
    return card && card.link_url && card.link_text
  }

  // Get link details
  const getLink = (feature: any, packageTitle: string) => {
    const card = feature.pricing_cards.find((card: any) => card.title.toLowerCase() === packageTitle.toLowerCase())
    return card ? { url: card.link_url, text: card.link_text } : { url: null, text: null }
  }

  // Highlight the "standard" package
  const getPackageHighlight = (packageTitle: string) => {
    return packageTitle.toLowerCase() === "standard" ? "border-blue-500 border-2" : "border-gray-300 border"
  }

  // Get color for package title
  const getPackageColor = (packageTitle: string) => {
    switch (packageTitle.toLowerCase()) {
      case "standard":
        return "text-blue-500"
      case "custom":
        return "text-pink-500"
      default:
        return "text-blue-500"
    }
  }

  return (
    <div className="w-full flex justify-center items-center border-gray-300 bg-gray-50">
      <div className="xl:w-[95%] 2xl:w-[80%] mx-auto px-4 py-12">
        <h2 className="text-center mb-10 font-bold text-homeblack text-2xl">{data?.title}</h2>
        <div className="overflow-auto px-2 max-w-[98%] min-w-[330px]">
          <div className="flex mx-2 relative gap-6">
            {/* Feature labels column */}
            <div className="text-left min-w-[120px] w-[20%] md:w-[10%] flex flex-col justify-around min-h-full font-bold">
              <p className="mb-6 font-bold">Packages</p>
              {features.map((feature, index) => (
                <div key={index} className="mb-6">
                  {feature.title}
                </div>
              ))}
            </div>

            {/* Package columns */}
            {packages.map((packageTitle) => (
              <div
                key={packageTitle}
                className={`rounded-xl bg-white text-start flex min-w-[300px] w-[22%] flex-col justify-around p-6 shadow-lg hover:shadow-xl transition-all ease-in-out duration-300 ${getPackageHighlight(packageTitle)}`}
              >
                <h4 className={`text-lg font-semibold capitalize ${getPackageColor(packageTitle)}`}>{packageTitle}</h4>

                {features.map((feature, index) => {
                  const content = findCardContent(feature, packageTitle)
                  const hasLinkForPackage = hasLink(feature, packageTitle)
                  const link = getLink(feature, packageTitle)

                  // Special handling for "Starting Price" feature
                  if (feature.title.toLowerCase() === "starting price") {
                    return (
                      <div key={index} className="mt-6 font-bold text-lg">
                        {packageTitle.toLowerCase() === "custom" ? (
                          <Button content={parseHtmlContent(content)} />
                        ) : (
                          <div className="text-pink" dangerouslySetInnerHTML={{ __html: content }} />
                        )}
                      </div>
                    )
                  }

                  // For "ideal for" feature
                  if (feature.title.toLowerCase() === "ideal for") {
                    return (
                      <div key={index} className=" mt-4" dangerouslySetInnerHTML={{ __html: content }} />
                    )
                  }

                  // Default rendering for other features
                  return <div key={index} className="my-4" dangerouslySetInnerHTML={{ __html: content }} />
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PricingTable

