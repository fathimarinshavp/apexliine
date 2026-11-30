'use client';

import { useEffect, useRef, useState } from 'react';

export default function Reveal({ as: Tag = 'div', className = '', delay = 0, instantOnMobile = false, children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (instantOnMobile && window.matchMedia('(max-width: 900px)').matches) {
      setVisible(true);
      return undefined;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' }
    );

    observer.observe(node);

    // Safety fallback: ensure element is revealed even on slow scrolls or unusual viewport bounds
    const safetyTimer = setTimeout(() => {
      setVisible(true);
    }, 700);

    return () => {
      observer.disconnect();
      clearTimeout(safetyTimer);
    };
  }, [instantOnMobile]);

  const mobileClass = instantOnMobile ? ' reveal--instant-mobile' : '';

  return (
    <Tag
      ref={ref}
      className={`reveal${mobileClass}${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
