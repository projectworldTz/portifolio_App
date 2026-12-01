import { useState, type ImgHTMLAttributes } from 'react'

/**
 * Image that fades in once loaded, over a soft placeholder — avoids the
 * abrupt top-to-bottom paint of large screenshots.
 */
export default function FadeImage({ className = '', onLoad, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [loaded, setLoaded] = useState(false)
  return (
    <img
      {...props}
      onLoad={(e) => {
        setLoaded(true)
        onLoad?.(e)
      }}
      ref={(el) => {
        // Cached images can finish loading before React attaches onLoad.
        if (el?.complete && el.naturalWidth > 0 && !loaded) setLoaded(true)
      }}
      className={`transition-[opacity,filter] duration-700 ease-out ${loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'} ${className}`}
    />
  )
}
