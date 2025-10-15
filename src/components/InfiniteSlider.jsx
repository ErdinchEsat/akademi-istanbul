import React, { useEffect, useRef, useState } from 'react';
import CourseCard from './CourseCard';

const InfiniteSlider = ({ courses, showPrice = true, className = "" }) => {
  const sliderRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [sliderWidth, setSliderWidth] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);
  const animationRef = useRef(null);
  const positionRef = useRef(0);
  const speed = 0.5; // pixels per frame (adjust for speed)

  // Calculate slider dimensions
  useEffect(() => {
    const updateDimensions = () => {
      if (sliderRef.current) {
        const slider = sliderRef.current;
        const sliderRect = slider.getBoundingClientRect();
        setSliderWidth(sliderRect.width);
        setCardWidth(288 + 24); // 288px (w-72) + 24px gap
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, [courses]);

  // Animation loop
  useEffect(() => {
    const animate = () => {
      if (!isHovered && sliderRef.current) {
        positionRef.current -= speed;
        
        // Reset position when we've moved one full set of cards
        if (Math.abs(positionRef.current) >= cardWidth * courses.length) {
          positionRef.current = 0;
        }
        
        if (sliderRef.current) {
          sliderRef.current.style.transform = `translateX(${positionRef.current}px)`;
        }
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isHovered, cardWidth, courses.length]);

  // Duplicate courses for seamless loop
  const duplicatedCourses = [...courses, ...courses];

  return (
    <div 
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        ref={sliderRef}
        className="flex gap-6 transition-transform duration-300 ease-out"
        style={{
          width: `${cardWidth * duplicatedCourses.length}px`,
          transform: `translateX(${positionRef.current}px)`
        }}
      >
        {duplicatedCourses.map((course, index) => (
          <div 
            key={`${course.id}-${index}`}
            className="slider-card flex-shrink-0 w-72 h-72"
          >
            <CourseCard course={course} showPrice={showPrice} />
          </div>
        ))}
      </div>
      
      {/* Gradient overlays for smooth edges */}
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent dark:from-gray-900 dark:to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent dark:from-gray-900 dark:to-transparent pointer-events-none z-10" />
    </div>
  );
};

export default InfiniteSlider;
