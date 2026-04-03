import React, { useEffect, useRef, useState } from "react";

type LazyImageProps = {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
  srcSet?: string;
  sizes?: string;
};

const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  className = "",
  placeholder,
  srcSet,
  sizes,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observerInstance.unobserve(entry.target); // unobserve this image only
          }
        });
      },
      { threshold: 0.1 } // load when 10% visible
    );

    const current = imgRef.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, []);

  return (
    <img
      ref={imgRef}
      src={isVisible ? src : placeholder || undefined}
      srcSet={isVisible ? srcSet : undefined}
      sizes={isVisible ? sizes : undefined}
      alt={alt}
      loading="lazy" // ✅ browser-native lazy loading too
      onLoad={() => setLoaded(true)}
      className={`transition-all duration-700 ease-in-out ${
        loaded ? "opacity-100 blur-0" : "opacity-0 blur-md"
      } ${className}`}
    />
  );
};

export default LazyImage;
