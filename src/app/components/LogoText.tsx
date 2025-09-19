'use client';

import Image from 'next/image';
import Link from 'next/link';

interface LogoTextProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  href?: string;
  priority?: boolean;
}

export default function LogoText({ 
  size = 'md', 
  className = '',
  href = '/',
  priority = false
}: LogoTextProps) {
  const sizeClasses = {
    sm: { width: 84, height: 22, sizes: '(max-width: 640px) 84px, 84px' },
    md: { width: 132, height: 30, sizes: '(max-width: 640px) 128px, (max-width: 1024px) 132px, 144px' },
    lg: { width: 196, height: 44, sizes: '(max-width: 640px) 156px, (max-width: 1024px) 196px, 196px' }
  };

  const currentSize = sizeClasses[size];

  const LogoContent = () => (
    <div className={`flex items-center ${className}`}>
      <Image
        src="/Logo_text.svg"
        alt="NOXORN"
        width={currentSize.width}
        height={currentSize.height}
        sizes={currentSize.sizes}
        className="h-[26px] sm:h-[28px] w-auto object-contain object-left select-none align-middle"
        priority={priority}
        loading={priority ? 'eager' : 'lazy'}
      />
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block focus:outline-none focus:ring-2 focus:ring-[#00d4ff] focus:ring-offset-2 rounded">
        <LogoContent />
      </Link>
    );
  }

  return <LogoContent />;
}
