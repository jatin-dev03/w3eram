"use client"
import { usePathname } from "next/navigation"

const Canonical = () => {
  const pathname = usePathname()
  // The cached homepage owns its canonical in server metadata so it exists
  // before hydration. Other routes retain their existing canonical behavior.
  if (!pathname || pathname === "/") return null

  const cleanPath = pathname
    .replace(/^\/?(?:https?:\/+(?:www\.)?w3era\.com)?/i, "/")
    .replace(/^\/+/, "/")
  const normalizedPath = cleanPath.endsWith("/") ? cleanPath : `${cleanPath}/`
  const currentUrl = `https://www.w3era.com${normalizedPath}`

  return <link rel="canonical" href={currentUrl} />
}

export default Canonical
