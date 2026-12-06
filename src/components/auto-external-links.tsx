"use client"

import { useEffect } from "react"

const EXCLUDED_DOMAINS = ["w3era.com","wranker.com","vefogix.com","portyourdoc.com","clearout.io","tecla.io","hevodata.com","design.com","brandcrowd.com","adobe.com","plusai.com","scrapfly.io","dapachecker.org","paperform.co","bettervideocontent.com","castr.com","blacksmith.agency","flipsnack.com","highstacksolutions.com","prepostseo.com","fieldpromax.com","uniqode.com","the-qrcode-generator.com","aikido.dev","chromatix.com.au","airfocus.com","digitalsilk.com","summarizer.org","productive.io","superannotate.com","scrapfly.io","online.lifelonglearning.jhu.edu","mygreatlearning.com","1up.ai","saynine.ai","cloudchipr.com","hesfintech.com","helpsquad.com","paramountdigital.co.uk","citypagez.com","qooper.io","windscribe.com","veed.io","arcsite.com","xurrent.com","adobe.com","editpad.org","imagetotext.io","citypagez.com","depositphotos.com","propellocloud.com","hotelsmarters.com","dataguard.com","mavlers.com","papirfly.com","useinsider.com","skillfloor.com","plagiarismdetector.net","apyhub.com","xenoss.io","humanizeai.net","testrigor.com","picsart.com","swovo.com","essayhumanizer.io","bluehost.com","create.vista.com","dnschecker.org","sujitshukla.com","ultahost.com","stepper.io","smartlead.ai","birdviewpsa.com","smashbrand.com","contentstack.com","chromewebstore.google.com","oveit.com","certero.com","sender.net","the-qrcode-generator.com","seranking.com","referralrock.com","quillbot.com","proxidize.com","truthscan.com","citypagez.com","venturz.co","nslookup.am","controld.com","leadangel.com","visible.seranking.com","recruitcrm.io","vendasta.com","qrcode-tiger.com","form-qr-code-generator.com","getsaral.com","reverbico.com","myidcm.com","moneypanda.ph","quickloanspanda.co.za","semrush.com"]

export default function ExternalLinkHandler() {
  useEffect(() => {
    const handleExternalLink = (link: Element) => {
        const href = link.getAttribute("href")

        // Skip if no href or if it's an internal link
        if (
          !href ||
          href.startsWith("/") ||
          href.startsWith("#") ||
          href.startsWith("mailto:") ||
          href.startsWith("tel:")
        ) {
          return
        }

        try {
          const url = new URL(href, window.location.origin)
          const currentDomain = window.location.hostname
          const linkDomain = url.hostname

          // Check if it's an external link
          if (linkDomain !== currentDomain) {
            // Check if the domain should be excluded
            const shouldExclude = EXCLUDED_DOMAINS.some(
              (domain) => linkDomain === domain || linkDomain.endsWith(`.${domain}`),
            )

            if (!shouldExclude) {
              const currentRel = link.getAttribute("rel") || ""
              const relValues = currentRel.split(" ").filter(Boolean)

              // If rel already contains nofollow and noreferrer, nothing to do
              if (relValues.includes("nofollow") && relValues.includes("noreferrer")) {
                return
              }

              // If the element already has an explicit rel declared (e.g. in React JSX),
              // do not imperatively mutate it to prevent hydration mismatches
              if (link.hasAttribute("rel")) {
                return
              }

              // Apply default nofollow noreferrer to unmanaged external links lacking rel
              link.setAttribute("rel", "nofollow noreferrer")
            }
          }
        } catch (error) {
          // Handle invalid URLs gracefully
          console.warn("Invalid URL found:", href)
        }
    }

    // Defer the full-document anchor scan until browser idle so hydration is not blocked.
    let idleId: number | undefined
    let timeoutId: number | undefined
    const runInitialScan = () => {
      document.querySelectorAll("a[href]").forEach(handleExternalLink)
    }
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(runInitialScan, { timeout: 1500 })
    } else {
      timeoutId = window.setTimeout(runInitialScan, 500)
    }

    // Ensure any external link clicked before the idle scan finishes still gets rel applied.
    const onPointerDownCapture = (event: Event) => {
      const target = event.target as Element | null
      const link = target?.closest?.("a[href]")
      if (link) handleExternalLink(link)
    }
    document.addEventListener("pointerdown", onPointerDownCapture, { capture: true, passive: true })

    const observer = new MutationObserver((mutations) => {
      const links = new Set<Element>()

      mutations.forEach((mutation) => {
        if (mutation.type === "attributes") {
          const target = mutation.target as Element
          if (target.matches("a[href]")) {
            links.add(target)
          }
          return
        }

        if (mutation.type === "childList") {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              const element = node as Element
              if (element.matches("a[href]")) {
                links.add(element)
              }
              element.querySelectorAll("a[href]").forEach((link) => links.add(link))
            }
          })
        }
      })

      links.forEach(handleExternalLink)
    })

    // Start observing
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      // Ignore our own rel updates to avoid observer feedback.
      attributeFilter: ["href"],
    })

    // Cleanup
    return () => {
      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId)
      }
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId)
      }
      document.removeEventListener("pointerdown", onPointerDownCapture, { capture: true })
      observer.disconnect()
    }
  }, [])

  return null // This component doesn't render anything
}
