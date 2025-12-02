/**
 * Loading skeleton component for better perceived performance
 */

import React from 'react';

interface LoadingSkeletonProps {
  className?: string;
  lines?: number;
  height?: string;
  width?: string;
  animated?: boolean;
}

export function LoadingSkeleton({
  className = '',
  lines = 1,
  height = 'h-4',
  width = 'w-full',
  animated = true,
}: LoadingSkeletonProps) {
  const animationClass = animated ? 'animate-pulse' : '';
  
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className={`${height} ${width} bg-gray-200 rounded ${animationClass} dark:bg-gray-700`}
        />
      ))}
    </div>
  );
}

interface CardSkeletonProps {
  className?: string;
  showAvatar?: boolean;
  showTitle?: boolean;
  showDescription?: boolean;
  showActions?: boolean;
}

export function CardSkeleton({
  className = '',
  showAvatar = true,
  showTitle = true,
  showDescription = true,
  showActions = true,
}: CardSkeletonProps) {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 ${className}`}>
      {showAvatar && (
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 bg-gray-200 rounded-full animate-pulse dark:bg-gray-700" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse dark:bg-gray-700" />
            <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse dark:bg-gray-700" />
          </div>
        </div>
      )}
      
      {showTitle && (
        <div className="space-y-2 mb-4">
          <div className="h-6 bg-gray-200 rounded w-full animate-pulse dark:bg-gray-700" />
          <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse dark:bg-gray-700" />
        </div>
      )}
      
      {showDescription && (
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-gray-200 rounded animate-pulse dark:bg-gray-700" />
          <div className="h-4 bg-gray-200 rounded w-4/5 animate-pulse dark:bg-gray-700" />
          <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse dark:bg-gray-700" />
        </div>
      )}
      
      {showActions && (
        <div className="flex space-x-2 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="h-10 bg-gray-200 rounded w-24 animate-pulse dark:bg-gray-700" />
          <div className="h-10 bg-gray-200 rounded w-24 animate-pulse dark:bg-gray-700" />
        </div>
      )}
    </div>
  );
}

interface FormSkeletonProps {
  className?: string;
  fields?: number;
}

export function FormSkeleton({
  className = '',
  fields = 3,
}: FormSkeletonProps) {
  return (
    <div className={`space-y-4 ${className}`}>
      {Array.from({ length: fields }).map((_, index) => (
        <div key={index} className="space-y-2">
          <div className="h-4 bg-gray-200 rounded w-1/3 animate-pulse dark:bg-gray-700" />
          <div className="h-10 bg-gray-200 rounded animate-pulse dark:bg-gray-700" />
        </div>
      ))}
      <div className="flex space-x-2 pt-4">
        <div className="h-10 bg-gray-200 rounded w-24 animate-pulse dark:bg-gray-700" />
        <div className="h-10 bg-gray-200 rounded w-24 animate-pulse dark:bg-gray-700" />
      </div>
    </div>
  );
}

interface ListSkeletonProps {
  className?: string;
  items?: number;
}

export function ListSkeleton({
  className = '',
  items = 3,
}: ListSkeletonProps) {
  return (
    <div className={`space-y-4 ${className}`}>
      {Array.from({ length: items }).map((_, index) => (
        <div key={index} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse dark:bg-gray-700" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse dark:bg-gray-700" />
              <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse dark:bg-gray-700" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}