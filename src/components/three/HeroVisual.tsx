'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const HeroSculpture = dynamic(() => import('@/scenes/HeroSculpture'), { ssr: false });

// Asked before the 3D drawing starts: without WebGL it would only log errors over the still drawing.
function hasWebGL() {
  const gl = document.createElement('canvas').getContext('webgl2');
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return !!gl;
}

export default function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)', true);
  const mobile = useMediaQuery('(max-width: 599px)', true);
  const [webgl, setWebgl] = useState(false);
  const moving = !reducedMotion && !mobile && webgl;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting && !reducedMotion && !mobile) setWebgl(hasWebGL());
      },
      { rootMargin: '100px' },
    );
    observer.observe(element);
    const onVisibility = () => setPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reducedMotion, mobile]);

  return (
    <div
      ref={ref}
      className="hero-visual"
      aria-label="An interactive layered sculpture representing data moving through an intelligent system"
    >
      <div className="visual-caption eyebrow">
        <span>Study 001 / Signal → System</span>
        <span>2026</span>
      </div>
      <div className="sculpture-fallback" aria-hidden="true">
        <div className="sculpture-stack">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      {moving && visible && (
        <div className="hero-canvas" aria-hidden="true">
          <HeroSculpture active={visible && pageVisible && !paused} mobile={mobile} />
        </div>
      )}
      {moving && visible && (
        <button
          className="visual-pause glass"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play sculpture animation' : 'Pause sculpture animation'}
          aria-pressed={paused}
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          {paused ? 'Play' : 'Pause'}
        </button>
      )}
      <div className="visual-footer">
        <p>
          A little structure.
          <br />A lot of possibility.
        </p>
        <span className="eyebrow">{moving ? 'Drag to explore' : 'A study in layers'}</span>
      </div>
    </div>
  );
}
