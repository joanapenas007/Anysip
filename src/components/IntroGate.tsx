import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { AnysipLogo } from './BrandMark';

interface IntroGateProps {
  onEnterComplete: () => void;
}

const EASE_SILK: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const IntroGate: React.FC<IntroGateProps> = ({ onEnterComplete }) => {
  const [isLeaving, setIsLeaving] = useState(false);
  const completedRef = useRef(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 75, damping: 24, mass: 0.8 });
  const smoothY = useSpring(pointerY, { stiffness: 75, damping: 24, mass: 0.8 });

  const waveDriftX = useTransform(smoothX, [-1, 1], [-22, 22]);
  const waveDriftY = useTransform(smoothY, [-1, 1], [-16, 16]);
  const blobDriftX = useTransform(smoothX, [-1, 1], [18, -18]);
  const blobDriftY = useTransform(smoothY, [-1, 1], [14, -14]);

  const triggerEntry = () => {
    if (isLeaving) return;
    setIsLeaving(true);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerEntry();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLeaving]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const finishTransition = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onEnterComplete();
  };

  return (
    <motion.div
      role="dialog"
      aria-label="Entrada anysip"
      onPointerMove={handlePointerMove}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: EASE_SILK } }}
      className="fixed inset-0 z-50 overflow-hidden bg-olive text-canvas flex flex-col justify-between p-6 md:p-12 select-none"
    >
      {/* Pure Botanical & Typographic Atmosphere (zero images) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          style={{ x: blobDriftX, y: blobDriftY }}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-28 -left-24 w-[360px] h-[360px] md:w-[620px] md:h-[620px] rounded-full bg-lime/15 blur-3xl"
        />
        <motion.div
          style={{ x: waveDriftX, y: waveDriftY }}
          animate={{ scale: [1.05, 0.96, 1.05] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 -right-24 w-[380px] h-[380px] md:w-[640px] md:h-[640px] rounded-full bg-blush/15 blur-3xl"
        />

        {/* Smooth Undulating Organic Botanical Waves */}
        <motion.svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          style={{ x: waveDriftX, y: waveDriftY }}
          className="absolute inset-0 w-full h-full opacity-40"
        >
          <motion.path
            d="M-80 240 C 280 80, 560 400, 900 220 C 1180 75, 1340 240, 1540 160"
            fill="none"
            stroke="#acc653"
            strokeWidth="1.25"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              isLeaving
                ? { pathLength: 1, opacity: 0 }
                : { pathLength: 1, opacity: 0.75 }
            }
            transition={{ duration: 1.35, ease: EASE_SILK }}
          />
          <motion.path
            d="M-80 680 C 300 810, 620 510, 960 680 C 1220 805, 1360 610, 1540 690"
            fill="none"
            stroke="#eda6bf"
            strokeWidth="1.25"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              isLeaving
                ? { pathLength: 1, opacity: 0 }
                : { pathLength: 1, opacity: 0.75 }
            }
            transition={{ duration: 1.45, delay: 0.12, ease: EASE_SILK }}
          />
          <motion.path
            d="M-80 470 C 320 380, 660 560, 1020 450 C 1260 375, 1380 480, 1540 430"
            fill="none"
            stroke="#faf3ec"
            strokeOpacity="0.22"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, delay: 0.22, ease: EASE_SILK }}
          />
        </motion.svg>

        {/* Minimal Floating Botanical Droplet Orbs */}
        <motion.div
          animate={{ y: [0, -14, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[22%] left-[12%] w-3.5 h-3.5 rounded-full bg-lime/70"
        />
        <motion.div
          animate={{ y: [0, 14, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 7.5, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[26%] right-[14%] w-4 h-4 rounded-full bg-blush/75"
        />
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 8, delay: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block absolute bottom-[24%] left-[18%] w-3 h-3 rounded-full border border-canvas/45"
        />
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 6, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block absolute bottom-[22%] right-[18%] w-2.5 h-2.5 rounded-full bg-lime/60"
        />
      </div>

      {/* Whisper Top Strip */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: isLeaving ? 0 : 1, y: isLeaving ? -12 : 0 }}
        transition={{ duration: 0.55, ease: EASE_SILK }}
        className="relative z-20 flex items-center justify-center text-[12px] md:text-[13.5px] font-serif italic tracking-wide text-canvas/85"
      >
        <span>smoothies · matcha · cafés · cocktails</span>
      </motion.div>

      {/* Center Stage: Pops Logo + Syne & Cormorant Garamond Editorial Typography */}
      <motion.div
        animate={
          isLeaving
            ? { opacity: 0, y: -24, scale: 0.97 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: 0.5, ease: EASE_SILK }}
        className="relative z-20 my-auto max-w-[860px] mx-auto w-full flex flex-col items-center text-center px-2"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.08, ease: EASE_SILK }}
          className="mb-5 md:mb-8"
        >
          <AnysipLogo size="xl" variant="canvas" />
        </motion.div>

        <div className="overflow-hidden py-1">
          <motion.h1
            initial={{ y: '95%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.18, ease: EASE_SILK }}
            className="font-display text-[clamp(2.35rem,6.4vw,5.25rem)] font-bold leading-[0.94] tracking-[-0.035em] text-canvas headline-balance"
          >
            Cada gole nasce{' '}
            <em className="font-serif italic font-medium text-[1.12em] tracking-[-0.015em] text-blush">
              do que já tens
            </em>{' '}
            em casa.
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.34, ease: EASE_SILK }}
          className="mt-5 md:mt-7 text-[15px] md:text-[18px] text-canvas/85 max-w-[42ch] leading-relaxed"
        >
          Escolhe ingredientes reais da tua cozinha e descobre receitas imediatas em ml e g.
        </motion.p>

        {/* Rounded-Full Tactile CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.44, ease: EASE_SILK }}
          className="mt-8 md:mt-11"
        >
          <motion.button
            type="button"
            onClick={triggerEntry}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group min-h-[56px] px-9 md:px-12 rounded-full bg-lime text-olive text-[15.5px] md:text-[16.5px] font-semibold inline-flex items-center gap-3.5 cursor-pointer transition-colors duration-200 hover:bg-blush"
          >
            <span>Entrar no anysip</span>
            <span className="w-8 h-8 rounded-full bg-olive text-canvas flex items-center justify-center transition-transform duration-200 group-hover:translate-x-1">
              <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
            </span>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Bottom Whisper */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLeaving ? 0 : 1 }}
        transition={{ duration: 0.6, delay: 0.52 }}
        className="relative z-20 flex items-center justify-center text-[12px] text-canvas/65"
      >
        <span>Toca no botão ou prime Enter para continuar</span>
      </motion.div>

      {/* Silky Smooth Sweeping Organic Wave Veil (Cross-fades seamlessly into HomeScreen via App AnimatePresence) */}
      <AnimatePresence>
        {isLeaving && (
          <div aria-hidden="true" className="fixed inset-0 z-[60] pointer-events-none">
            <motion.div
              initial={{ y: '100%', borderTopLeftRadius: '55%', borderTopRightRadius: '55%' }}
              animate={{ y: '0%', borderTopLeftRadius: '0%', borderTopRightRadius: '0%' }}
              transition={{ duration: 0.62, ease: EASE_SILK }}
              className="fixed inset-0 bg-lime/85"
            />
            <motion.div
              initial={{ y: '100%', borderTopLeftRadius: '55%', borderTopRightRadius: '55%' }}
              animate={{ y: '0%', borderTopLeftRadius: '0%', borderTopRightRadius: '0%' }}
              transition={{ duration: 0.66, delay: 0.1, ease: EASE_SILK }}
              className="fixed inset-0 bg-blush/90"
            />
            <motion.div
              initial={{ y: '100%', borderTopLeftRadius: '55%', borderTopRightRadius: '55%' }}
              animate={{ y: '0%', borderTopLeftRadius: '0%', borderTopRightRadius: '0%' }}
              transition={{ duration: 0.68, delay: 0.2, ease: EASE_SILK }}
              onAnimationComplete={finishTransition}
              className="fixed inset-0 bg-olive flex items-center justify-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3, ease: EASE_SILK }}
              >
                <AnysipLogo size="lg" variant="canvas" />
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
