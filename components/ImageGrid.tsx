import Image from 'next/image'
import clsx from 'clsx'

interface ImageItem {
  src: string
  alt: string
}

interface ImageGridProps {
  images: ImageItem[]
  columns?: 2 | 3 | 4
  className?: string
}

export default function ImageGrid({
  images,
  columns = 3,
  className,
}: ImageGridProps) {
  return (
    <div
      className={clsx(
        'grid gap-3',
        columns === 2 && 'grid-cols-1 sm:grid-cols-2',
        columns === 3 && 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        columns === 4 && 'grid-cols-2 lg:grid-cols-4',
        className
      )}
    >
      {images.map((image, index) => (
        <div key={index} className="relative aspect-[4/3] overflow-hidden group">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes={
              columns === 2
                ? '(max-width: 640px) 100vw, 50vw'
                : columns === 3
                ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
                : '(max-width: 640px) 50vw, 25vw'
            }
          />
        </div>
      ))}
    </div>
  )
}
