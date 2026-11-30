'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import styles from './About.module.css';
import { whoWeAre } from '../../app/data/about';
import { ScrollRevealText, ZoomText } from '../animations';

const SHAPE_PATH =
  'M146 0 H564 A16 16 0 0 1 580 16 V524 A16 16 0 0 1 564 540 H316 A16 16 0 0 0 300 556 V624 A16 16 0 0 1 284 640 H16 A16 16 0 0 1 0 624 V116 A16 16 0 0 1 16 100 H114 A16 16 0 0 0 130 84 V16 A16 16 0 0 1 146 0 Z';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-title"
      className={styles.about}
    >
      <svg className={styles.svgDefs} aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="aboutShape" clipPathUnits="objectBoundingBox">
            <path d={SHAPE_PATH} transform="scale(0.0017241379310344827 0.0015625)" />
          </clipPath>
        </defs>
      </svg>

      <div className={styles.layout}>
        <div className={styles.content}>
          <ZoomText as="h2" id="about-title" className={styles.heading}>
            <ScrollRevealText as="span" by="words" stagger={0.06} y={30}>ABOUT</ScrollRevealText>
          </ZoomText>

          <ScrollRevealText as="p" className={styles.statement} by="words" stagger={0.03} y={26} delay={0.05}>
            WE ARE A PRINTING HOUSE FOR BRANDS THAT WANT TO BE REMEMBERED
          </ScrollRevealText>

          <div className={styles.columns}>
            <div className={styles.column}>
              <h3 className={styles.label}>Who we are</h3>
              <ScrollRevealText
                as="p"
                id="home-about-copy"
                className={`${styles.text} ${styles.textClamped}`}
                by="words"
                stagger={0.006}
                y={14}
              >
                {whoWeAre.slice(0, 2).join(' ')}
              </ScrollRevealText>
              <Link href="/about" className={styles.readMore} aria-label="Read more on the About Us page">
                <span>Read more</span>
                <span className={styles.readMoreIcon} aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className={`${styles.media} ${visible ? styles.isVisible : ''}`}>
          <div className={styles.imageFrame}>
            {imageFailed ? (
              <div className={styles.fallback} aria-hidden="true" />
            ) : (
              <Image
                src="/images/project-bound-catalogue.jpg"
                alt="Bound catalogues stacked in a clean studio setting"
                fill
                sizes="(max-width: 900px) 100vw, 30vw"
                priority={false}
                className={styles.image}
                onError={() => setImageFailed(true)}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
