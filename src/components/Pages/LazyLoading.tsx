"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  children: React.ReactNode;
  height?: string;
}

type ObserverEntry = {
  element: Element;
  onVisible: () => void;
};

const DEFAULT_ROOT_MARGIN = "120px";

const observerCallbacks = new Map<Element, () => void>();
const mountQueue: Array<() => void> = [];

let sharedObserver: IntersectionObserver | null = null;
let queueScheduled = false;

function flushMountQueue(deadline?: IdleDeadline) {
  queueScheduled = false;

  while (mountQueue.length > 0) {
    if (deadline && deadline.timeRemaining() <= 4) {
      scheduleQueueFlush();
      return;
    }

    const next = mountQueue.shift();
    next?.();

    // Without idle callback support, mount one section per tick to avoid long tasks.
    if (!deadline) {
      scheduleQueueFlush();
      return;
    }
  }
}


function scheduleQueueFlush() {
  if (queueScheduled || mountQueue.length === 0) return;

  queueScheduled = true;

  if (typeof window !== "undefined" && "requestIdleCallback" in window) {
    window.requestIdleCallback((deadline) => flushMountQueue(deadline), {
      timeout: 600,
    });
    return;
  }

  setTimeout(() => flushMountQueue(), 16);
}

function enqueueMount(callback: () => void) {
  mountQueue.push(callback);
  scheduleQueueFlush();
}

function getSharedObserver() {
  if (sharedObserver || typeof window === "undefined") {
    return sharedObserver;
  }

  sharedObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const callback = observerCallbacks.get(entry.target);
        if (!callback) return;

        observerCallbacks.delete(entry.target);
        sharedObserver?.unobserve(entry.target);
        enqueueMount(callback);
      });
    },
    {
      rootMargin: DEFAULT_ROOT_MARGIN,
      threshold: 0.01,
    }
  );

  return sharedObserver;
}

function observeElement({ element, onVisible }: ObserverEntry) {
  const observer = getSharedObserver();
  if (!observer) return () => {};

  observerCallbacks.set(element, onVisible);
  observer.observe(element);

  return () => {
    observerCallbacks.delete(element);
    observer.unobserve(element);
  };
}

export default function LazyLoading({
  children,
  height = "400px",
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  const [show, setShow] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    return observeElement({
      element,
      onVisible: () => setShow(true),
    });
  }, []);

  return (
    <div
      ref={ref}
      style={{
        minHeight: show ? "auto" : height,
      }}
    >
      {show ? children : null}
    </div>
  );
}
