'use client';

import Image from 'next/image';
import Link from 'next/link';

interface LogoIconProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  href?: string;
  priority?: boolean;
}

export default function LogoIcon({ 
  size = 'md', 
  className = '',
  href = '/',
  priority = false
}: LogoIconProps) {
  const sizePx = {
    sm: { width: 22, height: 22 },
    md: { width: 26, height: 26 },
    lg: { width: 36, height: 36 }
  }[size];

  const img = (
    <Image
      src="/Logo_closeup.svg"
      alt="NOXORN Icon"
      width={sizePx.width}
      height={sizePx.height}
      sizes="(max-width: 640px) 24px, (max-width: 1024px) 28px, 40px"
      className={`select-none ${className}`}
      priority={priority}
      loading={priority ? 'eager' : 'lazy'}
    />
  );

  if (href) {
    return (
      <Link href={href} className="inline-block focus:outline-none focus:ring-2 focus:ring-[#00d4ff] focus:ring-offset-2 rounded">
        {img}
      </Link>
    );
  }

  return img;
}
