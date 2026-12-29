import { useCallback, useEffect, useRef, useState } from 'react';

interface SwarmHeadingProps {
  text: string;
  wrapperClassName?: string;
  headingClassName?: string;
  onIntroComplete?: () => void;
}

interface Particle {
  tx: number;
  ty: number;
  sx: number;
  sy: number;
  bx: number;
  by: number;
  size: number;
  isCyan: boolean;
  delay: number;
}

type AnimationPhase = 'intro' | 'rebuild' | 'idle';

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function SwarmHeading({
  text,
  wrapperClassName = '',
  headingClassName = '',
  onIntroComplete,
}: SwarmHeadingProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const phaseRef = useRef<AnimationPhase>('idle');
  const particlesRef = useRef<Particle[]>([]);
  const metricsRef = useRef<{ width: number; height: number; padX: number; padY: number }>({
    width: 0,
    height: 0,
    padX: 0,
    padY: 0,
  });
  const isVisibleRef = useRef<boolean>(true);
  const reducedMotionRef = useRef<boolean>(false);
  const introNotifiedRef = useRef<boolean>(false);
  const onIntroCompleteRef = useRef<(() => void) | undefined>(onIntroComplete);
  onIntroCompleteRef.current = onIntroComplete;

  const [headingOpacity, setHeadingOpacity] = useState<number>(() => {
    if (typeof window === 'undefined') return 1;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0;
  });

  const stopLoop = useCallback(() => {
    const wasIntro = phaseRef.current === 'intro';
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    phaseRef.current = 'idle';
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      canvas.width = 0;
      canvas.height = 0;
      canvas.style.width = '0px';
      canvas.style.height = '0px';
      canvas.style.left = '0px';
      canvas.style.top = '0px';
    }
    setHeadingOpacity(1);
    if (wasIntro && !introNotifiedRef.current) {
      introNotifiedRef.current = true;
      onIntroCompleteRef.current?.();
    }
  }, []);

  const sampleParticles = useCallback((): Particle[] => {
    const heading = headingRef.current;
    const canvas = canvasRef.current;
    if (!heading || !canvas) return [];

    const rect = heading.getBoundingClientRect();
    const width = Math.ceil(rect.width);
    const height = Math.ceil(rect.height);
    if (width <= 0 || height <= 0) return [];

    const isMobile = window.innerWidth < 640;
    const padX = isMobile ? 36 : 72;
    const padY = isMobile ? 28 : 48;
    const totalWidth = width + padX * 2;
    const totalHeight = height + padY * 2;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(totalWidth * dpr);
    canvas.height = Math.round(totalHeight * dpr);
    canvas.style.width = `${totalWidth}px`;
    canvas.style.height = `${totalHeight}px`;
    canvas.style.left = `${-padX}px`;
    canvas.style.top = `${-padY}px`;
    metricsRef.current = { width: totalWidth, height: totalHeight, padX, padY };

    const offscreen = document.createElement('canvas');
    offscreen.width = width;
    offscreen.height = height;
    const offCtx = offscreen.getContext('2d');
    if (!offCtx) return [];

    const style = window.getComputedStyle(heading);
    const fontString = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    offCtx.font = fontString;
    offCtx.fillStyle = '#ffffff';
    offCtx.textBaseline = 'alphabetic';

    const textNode = heading.firstChild;
    let drawnWithRange = false;

    if (textNode && textNode.nodeType === Node.TEXT_NODE && textNode.textContent) {
      const range = document.createRange();
      const content = textNode.textContent;
      const sampleMetrics = offCtx.measureText(content);
      const ascent =
        sampleMetrics.fontBoundingBoxAscent ||
        sampleMetrics.actualBoundingBoxAscent ||
        parseFloat(style.fontSize) * 0.78;
      const descent =
        sampleMetrics.fontBoundingBoxDescent ||
        sampleMetrics.actualBoundingBoxDescent ||
        parseFloat(style.fontSize) * 0.22;

      for (let i = 0; i < content.length; i++) {
        const ch = content[i];
        if (!ch.trim()) continue;
        range.setStart(textNode, i);
        range.setEnd(textNode, i + 1);
        const charRect = range.getBoundingClientRect();
        if (charRect.width <= 0 || charRect.height <= 0) continue;

        const x = charRect.left - rect.left;
        const lineTop = charRect.top - rect.top;
        const baselineY = lineTop + (charRect.height + ascent - descent) / 2;
        offCtx.fillText(ch, x, baselineY);
      }
      range.detach?.();
      drawnWithRange = true;
    }

    if (!drawnWithRange) {
      offCtx.textBaseline = 'top';
      offCtx.fillText(text, 0, 0);
    }

    const imageData = offCtx.getImageData(0, 0, width, height).data;
    const step = isMobile ? 3 : 2;
    const maxParticles = isMobile ? 400 : 1050;

    const rawPoints: Array<{ x: number; y: number }> = [];
    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const alpha = imageData[(y * width + x) * 4 + 3];
        if (alpha > 110) {
          rawPoints.push({ x, y });
        }
      }
    }

    let selected = rawPoints;
    if (rawPoints.length > maxParticles) {
      const stride = rawPoints.length / maxParticles;
      selected = [];
      for (let i = 0; i < maxParticles; i++) {
        selected.push(rawPoints[Math.floor(i * stride)]);
      }
    }

    let minX = width;
    let maxX = 0;
    let minY = height;
    let maxY = 0;
    for (let i = 0; i < selected.length; i++) {
      const pt = selected[i];
      if (pt.x < minX) minX = pt.x;
      if (pt.x > maxX) maxX = pt.x;
      if (pt.y < minY) minY = pt.y;
      if (pt.y > maxY) maxY = pt.y;
    }

    const centerX = selected.length > 0 ? (minX + maxX) / 2 : width / 2;
    const centerY = selected.length > 0 ? (minY + maxY) / 2 : height / 2;
    const halfSpanX = Math.max((maxX - minX) / 2, 1);
    const halfSpanY = Math.max((maxY - minY) / 2, 1);

    const minCanvasX = Math.max(-padX + 4, -(rect.left - 8));
    const maxCanvasX = Math.min(width + padX - 4, window.innerWidth - rect.left - 8);
    const minCanvasY = -padY + 4;
    const maxCanvasY = height + padY - 4;

    const scatterRadiusX = halfSpanX * 1.1 + padX * 0.85;
    const scatterRadiusY = halfSpanY * 1.2 + padY * 0.85;

    return selected.map((pt, idx) => {
      const angle = Math.random() * Math.PI * 2;
      const scale = 0.4 + Math.random() * 0.6;
      const sx = Math.max(
        minCanvasX,
        Math.min(maxCanvasX, centerX + Math.cos(angle) * scatterRadiusX * scale),
      );
      const sy = Math.max(
        minCanvasY,
        Math.min(maxCanvasY, centerY + Math.sin(angle) * scatterRadiusY * scale),
      );

      const ndx = (pt.x - centerX) / halfSpanX;
      const ndy = (pt.y - centerY) / halfSpanY;
      const outAngle = Math.atan2(ndy, ndx) + (Math.random() - 0.5) * 1.4;
      const burstDist = (isMobile ? 16 : 24) + Math.random() * (isMobile ? 22 : 34);
      const bx = Math.max(
        minCanvasX,
        Math.min(maxCanvasX, pt.x + Math.cos(outAngle) * burstDist),
      );
      const by = Math.max(
        minCanvasY,
        Math.min(maxCanvasY, pt.y + Math.sin(outAngle) * burstDist),
      );

      return {
        tx: pt.x,
        ty: pt.y,
        sx,
        sy,
        bx,
        by,
        size: isMobile ? 1.85 : 1.55,
        isCyan: idx % 2 === 0,
        delay: Math.random() * 0.16,
      };
    });
  }, [text]);

  const runAnimation = useCallback(
    (mode: 'intro' | 'rebuild') => {
      if (reducedMotionRef.current || !isVisibleRef.current) {
        stopLoop();
        return;
      }

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const particles = sampleParticles();
      if (particles.length === 0) {
        stopLoop();
        return;
      }

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      particlesRef.current = particles;
      phaseRef.current = mode;

      if (mode === 'intro') {
        setHeadingOpacity(0);
      }

      const totalDuration = 1500;
      const startTime = performance.now();

      const tick = (now: number) => {
        if (!isVisibleRef.current || reducedMotionRef.current) {
          stopLoop();
          return;
        }

        const elapsed = now - startTime;
        const progress = clamp01(elapsed / totalDuration);

        const { width, height, padX, padY } = metricsRef.current;
        const dpr = canvas.width / Math.max(width, 1);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const isDark = document.documentElement.classList.contains('dark');
        const mintColor = isDark ? '#34D399' : '#059669';
        const cyanColor = isDark ? '#22D3EE' : '#0284C7';

        let particleAlphaMultiplier = 1;
        if (mode === 'intro') {
          if (progress > 0.72) {
            const fadeT = clamp01((progress - 0.72) / 0.28);
            setHeadingOpacity(fadeT);
            particleAlphaMultiplier = 1 - fadeT;
          } else {
            setHeadingOpacity(0);
          }
        } else {
          if (progress < 0.12) {
            const outT = clamp01(progress / 0.12);
            setHeadingOpacity(1 - outT);
          } else if (progress > 0.74) {
            const inT = clamp01((progress - 0.74) / 0.26);
            setHeadingOpacity(inT);
            particleAlphaMultiplier = 1 - inT;
          } else {
            setHeadingOpacity(0);
          }
        }

        const list = particlesRef.current;
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          let px = p.tx;
          let py = p.ty;

          if (mode === 'intro') {
            const localT = clamp01((progress - p.delay * 0.6) / (0.78 - p.delay * 0.6));
            const eased = easeOutCubic(localT);
            px = p.sx + (p.tx - p.sx) * eased;
            py = p.sy + (p.ty - p.sy) * eased;
          } else {
            if (progress < 0.34) {
              const burstT = easeOutCubic(clamp01(progress / 0.34));
              px = p.tx + (p.bx - p.tx) * burstT;
              py = p.ty + (p.by - p.ty) * burstT;
            } else {
              const reformT = easeInOutCubic(
                clamp01((progress - 0.34 - p.delay * 0.25) / (0.48 - p.delay * 0.25)),
              );
              px = p.bx + (p.tx - p.bx) * reformT;
              py = p.by + (p.ty - p.by) * reformT;
            }
          }

          ctx.globalAlpha = 0.92 * particleAlphaMultiplier;
          ctx.fillStyle = p.isCyan ? cyanColor : mintColor;
          ctx.beginPath();
          ctx.arc(px + padX, py + padY, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (progress < 1) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          stopLoop();
        }
      };

      rafRef.current = window.requestAnimationFrame(tick);
    },
    [sampleParticles, stopLoop],
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
      if (event.matches) {
        stopLoop();
      }
    };
    mq.addEventListener('change', handleReducedMotionChange);

    let cancelled = false;

    const container = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (container && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            isVisibleRef.current = entry.isIntersecting;
            if (!entry.isIntersecting && phaseRef.current !== 'idle') {
              stopLoop();
            }
          }
        },
        { threshold: 0.05 },
      );
      observer.observe(container);
    }

    if (mq.matches) {
      setHeadingOpacity(1);
      if (!introNotifiedRef.current) {
        introNotifiedRef.current = true;
        onIntroCompleteRef.current?.();
      }
      return () => {
        mq.removeEventListener('change', handleReducedMotionChange);
        observer?.disconnect();
      };
    }

    let started = false;
    const safetyTimeout = window.setTimeout(() => {
      if (!cancelled && !started) {
        stopLoop();
        if (!introNotifiedRef.current) {
          introNotifiedRef.current = true;
          onIntroCompleteRef.current?.();
        }
      }
    }, 2200);

    const startAfterFonts = async () => {
      try {
        if ('fonts' in document) {
          await Promise.race([
            document.fonts.ready,
            new Promise((resolve) => window.setTimeout(resolve, 600)),
          ]);
        }
      } catch {
        // Proceed if font loading check throws
      }
      if (cancelled) return;
      started = true;
      runAnimation('intro');
    };

    startAfterFonts();

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimeout);
      mq.removeEventListener('change', handleReducedMotionChange);
      observer?.disconnect();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [text, runAnimation, stopLoop]);

  useEffect(() => {
    const handleResize = () => {
      if (phaseRef.current !== 'idle') {
        stopLoop();
      }
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [stopLoop]);

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (reducedMotionRef.current || phaseRef.current !== 'idle') return;
    runAnimation('rebuild');
  };

  const handleClick = () => {
    if (reducedMotionRef.current || phaseRef.current !== 'idle') return;
    runAnimation('rebuild');
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onClick={handleClick}
      className={`relative inline-block w-fit max-w-full self-start cursor-pointer ${wrapperClassName}`.trim()}
    >
      <h1
        ref={headingRef}
        style={{ opacity: headingOpacity }}
        className={`${headingClassName} motion-reduce:!opacity-100`.trim()}
      >
        {text}
      </h1>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute motion-reduce:hidden"
      />
    </div>
  );
}
