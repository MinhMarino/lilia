"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { TypingAnimation } from "./ui/typing-animation";

const heroPrimary = "#D53C4B";
const heroAccent = "#F2E6B1";

const slideEase = [0.22, 1, 0.36, 1] as const;
const ctaMicroLabels = ["Bắt đầu hành trình số", "Khám phá nền tảng", "Dùng thử ngay hôm nay"] as const;
const floatingAdvantageItems = [
  {
    label: "Chấm bài tự động bằng AI",
    className: "-left-5 top-[12%] sm:-left-10",
    delay: 0,
    parallaxX: 0.9,
    parallaxY: 0.6,
  },
  {
    label: "Quản lý đề thi tập trung",
    className: "-right-4 top-[18%] sm:-right-9",
    delay: 0.4,
    parallaxX: -0.85,
    parallaxY: 0.55,
  },
  {
    label: "Theo dõi kết quả theo thời gian thực",
    className: "-left-3 bottom-[11%] sm:-left-7",
    delay: 0.8,
    parallaxX: 0.7,
    parallaxY: -0.75,
  },
  {
    label: "Tiết kiệm vận hành cho nhà trường",
    className: "-right-2 bottom-[15%] sm:-right-8",
    delay: 1.2,
    parallaxX: -0.7,
    parallaxY: -0.65,
  },
] as const;

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [ctaLabelIndex, setCtaLabelIndex] = useState(0);
  const [ctaLabelWidth, setCtaLabelWidth] = useState<number | null>(null);
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 });
  const ctaMeasureRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const handleHeroMouseMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;

    setCursorOffset({
      x: ((event.clientX - centerX) / bounds.width) * 24,
      y: ((event.clientY - centerY) / bounds.height) * 24,
    });
  };

  const handleHeroMouseLeave = () => {
    setCursorOffset({ x: 0, y: 0 });
  };

  useEffect(() => {
    if (reduceMotion) return;

    const labelTicker = window.setInterval(() => {
      setCtaLabelIndex((prev) => (prev + 1) % ctaMicroLabels.length);
    }, 3200);

    return () => {
      window.clearInterval(labelTicker);
    };
  }, [reduceMotion]);

  useEffect(() => {
    const updateCtaWidth = () => {
      const widestLabel = ctaMeasureRefs.current.reduce((maxWidth, labelNode) => {
        const width = labelNode?.getBoundingClientRect().width ?? 0;
        return width > maxWidth ? width : maxWidth;
      }, 0);

      if (widestLabel > 0) {
        setCtaLabelWidth(Math.ceil(widestLabel));
      }
    };

    updateCtaWidth();

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(updateCtaWidth);
    }

    window.addEventListener("resize", updateCtaWidth);
    return () => {
      window.removeEventListener("resize", updateCtaWidth);
    };
  }, []);

  const slideFromLeft = reduceMotion
    ? { hidden: {}, visible: {} }
    : {
      hidden: { opacity: 0, x: -44 },
      visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.55, ease: slideEase },
      },
    };

  const slideFromRight = reduceMotion
    ? { hidden: {}, visible: {} }
    : {
      hidden: { opacity: 0, x: 44 },
      visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.55, ease: slideEase },
      },
    };

  const stagger = reduceMotion
    ? { hidden: {}, visible: {} }
    : {
      hidden: {},
      visible: {
        transition: { staggerChildren: 0.1, delayChildren: 0.06 },
      },
    };

  const currentCtaMicroLabel = ctaMicroLabels[ctaLabelIndex] ?? ctaMicroLabels[0];

  return (
    <section
      id="home"
      className="relative overflow-x-clip overflow-y-visible bg-white pb-16 pt-6 sm:pb-20 sm:pt-8 lg:pb-24 lg:pt-10"
      aria-labelledby="hero-heading"
    >
      {/* Background modern Blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <motion.div
          className="absolute -left-20 top-0 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(213,60,75,0.08)_0%,transparent_70%)] blur-[80px]"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-20 bottom-20 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(242,230,177,0.15)_0%,transparent_70%)] blur-[100px]"
          animate={{
            x: [0, -40, 0],
            y: [0, -60, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 xl:px-[104px]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8 xl:gap-12">
          <motion.div
            className="relative z-10 max-w-xl lg:max-w-none"
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h1
              id="hero-heading"
              className="text-[2.5rem] font-semibold leading-[1.29] tracking-tight text-black sm:text-5xl lg:text-[4.25rem] lg:leading-[1.29]"
              variants={stagger}
            >
              <motion.span className="block" variants={slideFromLeft}>
                <TypingAnimation text="Thi cùng Lilia" delay={0.1} />
              </motion.span>
            </motion.h1>

            <motion.p className="mt-6 max-w-[501px] text-lg font-medium leading-[1.5] text-[var(--foreground)] sm:text-[1.375rem]" variants={slideFromLeft}>
              Giải pháp quản trị và tổ chức thi trực tuyến với AI, tối ưu vận hành và tiết kiệm thời gian.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10"
              variants={slideFromLeft}
            >
              <motion.div
                className="group relative inline-flex"
                whileHover="hover"
                whileTap={{ scale: 0.96 }}
              >
                <motion.span
                  className="pointer-events-none absolute -inset-[2px] rounded-[52px] blur-[8px]"
                  style={{
                    background: `linear-gradient(120deg, ${heroAccent} 0%, ${heroPrimary} 48%, ${heroAccent} 100%)`,
                  }}
                  aria-hidden
                  animate={
                    reduceMotion
                      ? { opacity: 0.6 }
                      : { opacity: [0.5, 0.82, 0.5], scale: [1, 1.03, 1] }
                  }
                  whileHover={
                    reduceMotion
                      ? { opacity: 0.75 }
                      : { opacity: 1, scale: 1.1, filter: "blur(14px)" }
                  }
                  transition={
                    reduceMotion
                      ? { duration: 0.2 }
                      : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                  }
                />
                <Link
                  href="#features"
                  className="relative z-10 flex cursor-pointer items-center gap-0 overflow-hidden rounded-[49px] border border-[#D53C4B] bg-[#fff7db] pl-9 pr-2 py-3 shadow-[0_4px_11px_rgba(0,0,0,0.2)] outline-none ring-[var(--ring)] transition-all duration-500 hover:shadow-[0_12px_32px_rgba(213,60,75,0.45)] focus-visible:ring-2 sm:pl-[2.125rem] hover:-translate-y-1"
                >
                  <span
                    className="relative inline-flex min-w-[14.5rem] pr-5 text-xl font-bold tracking-[-0.02em] text-black transition-colors duration-300 group-hover:text-[#D53C4B]"
                    style={ctaLabelWidth ? { width: `${ctaLabelWidth}px` } : undefined}
                  >
                    <span className="pointer-events-none absolute left-0 top-0 -z-10 opacity-0" aria-hidden>
                      {ctaMicroLabels.map((label, index) => (
                        <span
                          key={label}
                          ref={(node) => {
                            ctaMeasureRefs.current[index] = node;
                          }}
                          className="block whitespace-nowrap text-xl font-bold tracking-[-0.02em]"
                        >
                          {label}
                        </span>
                      ))}
                    </span>
                    {reduceMotion ? (
                      ctaMicroLabels[0]
                    ) : (
                      <AnimatePresence initial={false} mode="popLayout">
                        <motion.span
                          key={`cta-micro-label-${ctaLabelIndex}`}
                          className="inline-block whitespace-nowrap"
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -15 }}
                          transition={{ duration: 0.45, ease: [0.25, 1, 0.36, 1] }}
                        >
                          {currentCtaMicroLabel}
                        </motion.span>
                      </AnimatePresence>
                    )}
                  </span>
                  <span className="relative flex h-[52px] w-[52px] shrink-0 items-center justify-center" aria-hidden>
                    <motion.span
                      className="pointer-events-none absolute inset-0 rounded-full"
                      style={{ backgroundColor: heroAccent }}
                      animate={
                        reduceMotion
                          ? { opacity: 0.22, scale: 1.04 }
                          : { opacity: [0.18, 0.38, 0.18], scale: [1.03, 1.16, 1.03] }
                      }
                      whileHover={reduceMotion ? { opacity: 0.3 } : { opacity: 0.55, scale: 1.28 }}
                      transition={
                        reduceMotion
                          ? { duration: 0.2 }
                          : { duration: 2.1, repeat: Infinity, ease: "easeInOut" }
                      }
                    />
                    <motion.span
                      className="relative z-10 flex h-full w-full items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: heroPrimary }}
                      whileHover={reduceMotion ? {} : { scale: 1.1, boxShadow: "0 0 20px rgba(213,60,75,0.6)" }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      <motion.svg
                        width="22"
                        height="27"
                        viewBox="0 0 24 30"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="ml-0.5"
                        animate={reduceMotion ? {} : { x: [0, 2, 0], scale: [1, 1.1, 1] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <path
                          d="M3 2.5L21 15L3 27.5V2.5Z"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                        />
                      </motion.svg>
                    </motion.span>
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          <div className="relative mx-auto w-full max-w-[min(100%,549px)] lg:mx-0 lg:justify-self-end">
            <motion.div
              className="relative mx-auto aspect-square w-full max-w-[549px]"
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              variants={slideFromRight}
              onMouseMove={handleHeroMouseMove}
              onMouseLeave={handleHeroMouseLeave}
            >
              {floatingAdvantageItems.map((item) => (
                <motion.div
                  key={item.label}
                  className={`pointer-events-none absolute z-20 ${item.className}`}
                  animate={
                    reduceMotion
                      ? { x: 0, y: 0 }
                      : {
                        x: cursorOffset.x * item.parallaxX,
                        y: cursorOffset.y * item.parallaxY,
                      }
                  }
                  transition={{ type: "spring", stiffness: 140, damping: 16, mass: 0.4 }}
                >
                  <motion.div
                    className="max-w-[185px] rounded-2xl border border-[#D53C4B]/30 bg-white px-3 py-2 shadow-[0_12px_24px_rgba(213,60,75,0.16)] sm:max-w-[230px] sm:px-4"
                    animate={
                      reduceMotion
                        ? {}
                        : { y: [0, -8, 0], x: [0, 4, 0], rotate: [0, -1.2, 0] }
                    }
                    transition={
                      reduceMotion
                        ? { duration: 0.2 }
                        : { duration: 6.4, repeat: Infinity, ease: "easeInOut", delay: item.delay }
                    }
                    aria-hidden
                  >
                    <span className="block text-xs font-semibold leading-5 text-[#B72F3D] sm:text-sm">{item.label}</span>
                  </motion.div>
                </motion.div>
              ))}
              <div className="absolute inset-0 z-0">
                <Image
                  src="/hero/hero-img.png"
                  alt="Minh họa nền tảng thi và chấm bài số hoá Lilia"
                  fill
                  className="object-contain object-center"
                  sizes="(max-width: 1024px) 88vw, 500px"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 sm:bottom-8 lg:bottom-10"
        initial={reduceMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <a
          href="#features"
          onClick={(e) => {
            e.preventDefault();
            const target = document.getElementById('features');
            if (target) {
              const y = target.getBoundingClientRect().top + window.scrollY;
              window.scrollTo({ top: y, behavior: 'smooth' });
            }
            // Add a fallback hash update
            history.pushState(null, '', '#features');
          }}
          className="group flex flex-col items-center gap-3 outline-none cursor-pointer"
          aria-label="Cuộn xuống phần tính năng"
        >
          <motion.span
            className="text-[11px] font-bold uppercase tracking-[0.25em] text-zinc-500 transition-colors duration-300 group-hover:text-[#D53C4B] sm:text-xs"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            Khám phá
          </motion.span>
          <div className="relative flex h-12 w-[24px] justify-center rounded-full border-2 border-[#D53C4B]/40 bg-white/80 pt-2 shadow-[0_4px_16px_rgba(213,60,75,0.15)] backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#D53C4B] group-hover:bg-white group-hover:shadow-[0_8px_24px_rgba(213,60,75,0.3)] sm:h-[52px] sm:w-[28px]">
            <motion.div
              animate={reduceMotion ? {} : { y: [0, 16, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-1.5 rounded-full bg-[#D53C4B] sm:h-2.5 sm:w-1.5"
            />
            {/* Vòng hào quang sáng lên khi hover */}
            <div className="absolute -inset-3 -z-10 rounded-full bg-[#D53C4B]/20 opacity-0 blur-xl transition-opacity duration-300 group-hover:animate-pulse group-hover:opacity-100" />
          </div>
        </a>
      </motion.div>
    </section>
  );
}
