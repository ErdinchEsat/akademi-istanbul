import React, { useEffect } from 'react';

const AccessibilityWrapper = ({ children, focusOnMount = false }) => {
  useEffect(() => {
    // Focus management for modals and route changes
    if (focusOnMount) {
      const focusableElements = document.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      
      if (focusableElements.length > 0) {
        focusableElements[0].focus();
      }
    }

    // Add keyboard navigation support
    const handleKeyDown = (e) => {
      // ESC key to close modals
      if (e.key === 'Escape') {
        const modals = document.querySelectorAll('[role="dialog"]');
        if (modals.length > 0) {
          const lastModal = modals[modals.length - 1];
          const closeButton = lastModal.querySelector('[data-close-modal]');
          if (closeButton) {
            closeButton.click();
          }
        }
      }

      // Arrow keys for carousels
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const carousel = document.querySelector('[data-carousel]');
        if (carousel) {
          const buttons = carousel.querySelectorAll('[data-carousel-button]');
          if (e.key === 'ArrowLeft' && buttons[0]) {
            buttons[0].click();
          } else if (e.key === 'ArrowRight' && buttons[1]) {
            buttons[1].click();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [focusOnMount]);

  return (
    <div
      role="main"
      aria-live="polite"
      aria-label="Ana içerik"
    >
      {children}
    </div>
  );
};

export default AccessibilityWrapper;
