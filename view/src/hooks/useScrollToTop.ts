import { useEffect } from 'react';
import { useLocation } from '@tanstack/react-router';

export const useScrollToTop = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [location.pathname]);
};
