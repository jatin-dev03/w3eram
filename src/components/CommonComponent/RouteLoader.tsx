'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import Loader from '@/components/CommonComponent/loader'

const MIN_SHOW_MS = 350
const NAVIGATION_SHOW_DELAY_MS = 1200
const SAFETY_HIDE_MS = 3000

function getNavigationUrl(target: EventTarget | null) {
  if (!(target instanceof Element)) return false
  const anchor = target.closest('a')
  if (!anchor) return false

  const href = anchor.getAttribute('href') || ''
  if (!href || href.startsWith('#')) return false
  if (anchor.target && anchor.target !== '_self') return false
  if (anchor.hasAttribute('download') || anchor.getAttribute('rel') === 'external') return false

  try {
    const url = new URL(href, window.location.href)
    if (url.origin !== window.location.origin) {
      return false
    }

    const currentUrl = new URL(window.location.href)
    const isSameDocumentNavigation =
      url.pathname === currentUrl.pathname &&
      url.search === currentUrl.search

    const isSamePageNavigation =
      url.pathname === currentUrl.pathname &&
      url.search === currentUrl.search &&
      url.hash === currentUrl.hash

    return isSameDocumentNavigation || isSamePageNavigation ? false : url
  } catch {
    return false
  }
}

export default function RouteLoader() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [visible, setVisible] = useState(false)
  const searchParamsKey = searchParams?.toString() ?? ''

  const startRef = useRef<number>(Date.now())
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const showTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const firstRenderRef = useRef(true)
  const visibleRef = useRef(false)
  const lastLocationRef = useRef({
    pathname,
    search: searchParamsKey,
  })

  const setLoaderVisibility = useCallback((nextVisible: boolean) => {
    visibleRef.current = nextVisible
    setVisible(nextVisible)
  }, [])

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current)
      hideTimerRef.current = null
    }
  }, [])

  const clearShowTimer = useCallback(() => {
    if (showTimerRef.current) {
      clearTimeout(showTimerRef.current)
      showTimerRef.current = null
    }
  }, [])

  const clearSafetyTimer = useCallback(() => {
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current)
      safetyTimerRef.current = null
    }
  }, [])

  const show = useCallback(() => {
    clearShowTimer()
    clearHideTimer()
    clearSafetyTimer()
    startRef.current = Date.now()
    setLoaderVisibility(true)

    safetyTimerRef.current = setTimeout(() => setLoaderVisibility(false), SAFETY_HIDE_MS)
  }, [clearHideTimer, clearSafetyTimer, clearShowTimer, setLoaderVisibility])

  const scheduleShow = useCallback(() => {
    clearShowTimer()

    showTimerRef.current = setTimeout(() => {
      show()
    }, NAVIGATION_SHOW_DELAY_MS)
  }, [clearShowTimer, show])

  const hide = useCallback((minMs: number) => {
    clearShowTimer()

    if (!visibleRef.current) {
      clearHideTimer()
      clearSafetyTimer()
      return
    }

    const elapsed = Date.now() - startRef.current
    const delay = Math.max(minMs - elapsed, 0)

    clearHideTimer()
    clearSafetyTimer()
    hideTimerRef.current = setTimeout(() => setLoaderVisibility(false), delay)
  }, [clearHideTimer, clearSafetyTimer, clearShowTimer, setLoaderVisibility])

  useEffect(() => {
    return () => {
      clearHideTimer()
      clearShowTimer()
      clearSafetyTimer()
    }
  }, [clearHideTimer, clearSafetyTimer, clearShowTimer])

  useEffect(() => {
    lastLocationRef.current = {
      pathname,
      search: searchParamsKey,
    }
  }, [pathname, searchParamsKey])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return
      }

      if (getNavigationUrl(e.target)) {
        scheduleShow()
      }
    }
    const onPopState = () => {
      const currentPathname = window.location.pathname
      const currentSearch = window.location.search.replace(/^\?/, '')

      if (
        currentPathname === lastLocationRef.current.pathname &&
        currentSearch === lastLocationRef.current.search
      ) {
        return
      }

      scheduleShow()
    }

    window.addEventListener('click', onClick, true)
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('click', onClick, true)
      window.removeEventListener('popstate', onPopState)
    }
  }, [scheduleShow])

  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false
      return
    }

    hide(MIN_SHOW_MS)
  }, [pathname, searchParamsKey, hide])

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-10000 flex items-center justify-center bg-white/75 backdrop-blur-xs">
      <Loader />
    </div>
  )
}
