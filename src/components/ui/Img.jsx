import { useState } from 'react'

export default function Img({
  src,
  alt,
  className = '',
  loading = 'lazy',
  ...props
}) {
  const [failed, setFailed] = useState(false)
  if (failed) return null

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...props}
    />
  )
}