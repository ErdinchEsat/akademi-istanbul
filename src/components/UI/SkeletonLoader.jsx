import React from 'react';

const SkeletonLoader = ({ 
  type = 'card', 
  count = 1, 
  className = '',
  height = 'h-4',
  width = 'w-full'
}) => {
  const baseClasses = 'animate-pulse bg-gray-200 dark:bg-gray-700 rounded';
  
  const renderSkeleton = () => {
    switch (type) {
      case 'card':
        return (
          <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden ${className}`}>
            <div className="h-48 bg-gray-200 dark:bg-gray-700"></div>
            <div className="p-6">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
            </div>
          </div>
        );
      
      case 'text':
        return (
          <div className={`${baseClasses} ${height} ${width} ${className}`}></div>
        );
      
      case 'avatar':
        return (
          <div className={`${baseClasses} rounded-full w-12 h-12 ${className}`}></div>
        );
      
      case 'button':
        return (
          <div className={`${baseClasses} h-10 w-24 ${className}`}></div>
        );
      
      case 'list':
        return (
          <div className="space-y-3">
            {Array.from({ length: count }).map((_, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className={`${baseClasses} w-8 h-8 rounded-full`}></div>
                <div className="flex-1">
                  <div className={`${baseClasses} h-4 w-3/4 mb-2`}></div>
                  <div className={`${baseClasses} h-3 w-1/2`}></div>
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'table':
        return (
          <div className="space-y-3">
            {Array.from({ length: count }).map((_, index) => (
              <div key={index} className="flex space-x-4">
                <div className={`${baseClasses} h-4 w-1/4`}></div>
                <div className={`${baseClasses} h-4 w-1/3`}></div>
                <div className={`${baseClasses} h-4 w-1/6`}></div>
                <div className={`${baseClasses} h-4 w-1/4`}></div>
              </div>
            ))}
          </div>
        );
      
      case 'video':
        return (
          <div className={`bg-gray-200 dark:bg-gray-700 rounded-lg aspect-video ${className}`}>
            <div className="flex items-center justify-center h-full">
              <div className="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                <div className="w-8 h-8 bg-gray-400 dark:bg-gray-500 rounded"></div>
              </div>
            </div>
          </div>
        );
      
      case 'sidebar':
        return (
          <div className="space-y-4">
            <div className={`${baseClasses} h-6 w-1/2`}></div>
            <div className="space-y-2">
              {Array.from({ length: count }).map((_, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className={`${baseClasses} w-4 h-4 rounded`}></div>
                  <div className={`${baseClasses} h-4 flex-1`}></div>
                </div>
              ))}
            </div>
          </div>
        );
      
      default:
        return (
          <div className={`${baseClasses} ${height} ${width} ${className}`}></div>
        );
    }
  };

  if (count === 1) {
    return renderSkeleton();
  }

  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index}>
          {renderSkeleton()}
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
