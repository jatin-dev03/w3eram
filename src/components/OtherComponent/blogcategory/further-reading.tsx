import Link from "next/link"

interface ReadingLink {
  text: string
  href: string
}

interface ReadingSection {
  title: string
  links: ReadingLink[]
}

const sections: ReadingSection[] = [
  {
    title: "KNOWLEDGE BASE",
    links: [
      { text: "Web Design Resources", href: "/resources" },
      { text: "Web Design Technology", href: "/technology" },
      { text: "Web Design Glossary", href: "/glossary" },
      { text: "Ecommerce Web Design", href: "/ecommerce" },
    ],
  },
  {
    title: "SELECTED ARTICLES",
    links: [
      { text: "Why Is Web Design Important?", href: "/importance" },
      { text: "Web Design Tips", href: "/tips" },
      { text: "Web Design Best Practices", href: "/best-practices" },
      { text: "Web Design Pricing", href: "/pricing" },
    ],
  },
  {
    title: "WEB DESIGN TOOLS",
    links: [
      { text: "HTML Color Picker", href: "/color-picker" },
      { text: "HTML5 Tag Cheat Sheet", href: "/cheat-sheet" },
      { text: "Hex to RGB Converter", href: "/hex-rgb" },
      { text: "Web Design Cost Calculator", href: "/calculator" },
    ],
  },
  {
    title: "WEB DESIGN SERVICES",
    links: [
      { text: "Website Design Services", href: "/design-services" },
      { text: "Web Development Services", href: "/development-services" },
      { text: "Shopify Web Design Services", href: "/shopify-services" },
      { text: "Rapid Web Design Services", href: "/rapid-services" },
    ],
  },
]

export default function FurtherReading() {
  return (
    <div className="py-16 w-full lg:w-[95%] 2xl:w-[77%] px-4 md:px-6 lg:px-8  mx-auto">
      <h2 className=" text-homeblack font-bold text-center mb-12">Further Reading</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {sections.map((section) => (
          <div key={section.title} className="space-y-4">
            <div className="flex border-none items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue" />
              <p className="font-semibold text-homeblack  ">{section.title}</p>
            </div>
            <ul className="space-y-4 pt-4">
              {section.links.map((link) => (
                <li key={link.text} className="border-b border-textgrey pb-3">
                  <Link
                    href={link.href}
                    className="text-gray-800 hover:text-blue  transition-colors duration-200 block"
                  >
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

