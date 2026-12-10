import Image, { type ImageProps } from 'next/image'

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

type SiteImageProps = Omit<ImageProps, 'src'> & { src: string }

/**
 * Drop-in replacement for next/image on a static export hosted under a sub-path.
 *
 * With `images.unoptimized: true`, next/image emits `src` verbatim and does NOT add
 * `basePath`, so "/images/x.png" 404s on GitHub Pages (it must be "/ecce-website/images/x.png").
 * This wrapper prefixes root-relative paths and leaves absolute URLs alone.
 */
export default function SiteImage({ src, alt, ...rest }: SiteImageProps) {
  const resolved = src.startsWith('/') && !src.startsWith(BASE_PATH + '/') ? `${BASE_PATH}${src}` : src
  return <Image src={resolved} alt={alt} {...rest} />
}
