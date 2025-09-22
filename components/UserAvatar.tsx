'use client';

import { cn } from '@/lib/utils';

interface UserAvatarProps {
  src?: string;
  alt?: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export function UserAvatar({ 
  src, 
  alt = 'User avatar', 
  size = 'medium',
  className 
}: UserAvatarProps) {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16',
  };

  return (
    <div className={cn(
      'rounded-full bg-gray-600 flex items-center justify-center overflow-hidden',
      sizeClasses[size],
      className
    )}>
      {src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
        />
      ) : (
        <span className="text-gray-300 text-sm font-medium">
          {alt.charAt(0).toUpperCase()}
        </span>
      )}
    </div>
  );
}
