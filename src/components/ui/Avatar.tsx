import { clsx } from 'clsx'

interface AvatarProps {
  src: string
  alt: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  verified?: boolean
}

export function Avatar({ src, alt, size = 'sm', verified = false }: AvatarProps) {
  const sizeMap = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  }

  return (
    <div className="relative inline-flex shrink-0">
      <img
        src={src}
        alt={alt}
        className={clsx('rounded-full object-cover ring-2 ring-warm-parchment', sizeMap[size])}
      />
      {verified && (
        <span
          aria-label="Verified organiser"
          className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-jade-green rounded-full border-2 border-cloud-dancer"
        />
      )}
    </div>
  )
}
