import { useState, useEffect } from 'react';

export function useMobile() {
  const [isMobile, setIsMobile] = useState(false);
  const [isLowEnd, setIsLowEnd] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      const mobile = window.innerWidth < 768 || /Mobi|Android/i.test(navigator.userAgent);
      const lowEnd =
        navigator.hardwareConcurrency <= 2 ||
        (navigator.deviceMemory !== undefined && navigator.deviceMemory <= 2);
      setIsMobile(mobile);
      setIsLowEnd(lowEnd);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  // Disable heavy 3D on mobile or low-end devices
  const disable3D = isMobile || isLowEnd;

  return { isMobile, isLowEnd, disable3D };
}
