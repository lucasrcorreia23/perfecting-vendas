import Image from 'next/image'

interface PhoneFrameProps {
  children: React.ReactNode
  className?: string
}

/** Moldura de celular para as telas reais do app (780×1688). */
export default function PhoneFrame({children, className = ''}: PhoneFrameProps) {
  return (
    <div
      className={`relative aspect-[780/1688] overflow-hidden rounded-[13%/6%] border-[5px] border-[#0f0f0f] bg-night ${className}`}
    >
      {children}
    </div>
  )
}

interface PhoneScreenProps {
  src: string
  alt: string
  /** largura renderizada aproximada, para o next/image escolher o tamanho */
  sizes?: string
  priority?: boolean
  className?: string
}

export function PhoneScreen({src, alt, sizes = '280px', priority, className = ''}: PhoneScreenProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover object-top ${className}`}
    />
  )
}
