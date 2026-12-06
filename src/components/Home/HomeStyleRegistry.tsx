"use client";

import { createCache, extractStyle, StyleProvider } from '@ant-design/cssinjs';
import { useServerInsertedHTML } from 'next/navigation';
import { useRef, useState, type ReactNode } from 'react';

// Send the existing Ant Design styles with the homepage HTML so hydration does
// not introduce those styles after the browser has already laid out the page.
// Keep the cache per render, and allow later streamed sections to add styles.
export default function HomeStyleRegistry({ children }: { children: ReactNode }) {
  const [cache] = useState(() => createCache());
  const previousStyles = useRef('');

  useServerInsertedHTML(() => {
    const styles = extractStyle(cache, true);
    if (styles === previousStyles.current || styles === '.data-ant-cssinjs-cache-path{content:"";}') return null;
    previousStyles.current = styles;
    return (
      <style
        data-home-antd-styles=""
        data-rc-order="prepend"
        data-rc-priority="-1000"
        dangerouslySetInnerHTML={{ __html: styles }}
      />
    );
  });

  return <StyleProvider cache={cache}>{children}</StyleProvider>;
}
