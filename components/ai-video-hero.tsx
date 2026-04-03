"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { TypingAnimation } from "./ui/typing-animation";

const slideEase = [0.22, 1, 0.36, 1] as const;

const highlightPills = [
  "Sinh đề thông minh",
  "Cân bằng độ khó",
  "Đa dạng dạng câu hỏi",
  "Tiết kiệm thời gian",
] as const;

export function AIVideoHero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  useEffect(() => {
    const node = videoRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry) return;

        if (entry.isIntersecting) {
          node.play().catch(() => undefined);
          return;
        }

        node.pause();
      },
      { threshold: 0.3 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ai"
      className="relative overflow-hidden bg-gradient-to-b from-zinc-50 via-white to-zinc-50 py-20 sm:py-28"
      aria-labelledby="ai-hero-heading"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#D53C4B]/[0.04] blur-[100px]" />
        <div className="absolute -bottom-20 right-0 h-[400px] w-[400px] rounded-full bg-[#F2E6B1]/20 blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease: slideEase }}
        >
          <motion.div
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D53C4B]/20 bg-[#D53C4B]/[0.06] px-4 py-1.5"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          >
            <svg
              className="h-4 w-4 text-[#D53C4B]"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
              />
            </svg>
            <span className="text-sm font-semibold text-[#D53C4B]">
              Tính năng A.I
            </span>
          </motion.div>

          <h2
            id="ai-hero-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl"
          >
            <TypingAnimation text="Trợ lý A.I hỗ trợ soạn đề" delay={0.2} />
          </h2>

          <motion.p
            className="mt-5 text-base leading-relaxed text-zinc-600 sm:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.2, ease: slideEase }}
          >
            Chỉ với vài thao tác, A.I sẽ giúp bạn tạo đề thi chất lượng —
            phù hợp cấu trúc, cân bằng độ khó và tiết kiệm hàng giờ soạn thảo.
          </motion.p>
        </motion.div>

        <motion.div
          className="relative mt-12 sm:mt-16"
          initial={reduceMotion ? false : { opacity: 0, y: 40, scale: 0.97 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={{ duration: 0.8, delay: 0.3, ease: slideEase }}
        >
          <div className="relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-900 shadow-[0_20px_60px_rgba(0,0,0,0.12)] sm:rounded-3xl">
            <div className="flex items-center gap-2 border-b border-zinc-700/50 bg-zinc-800/80 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-xs font-medium text-zinc-400">
                Lilia — Soạn đề với A.I
              </span>
            </div>

            <video
              ref={videoRef}
              className="w-full"
              src="/videos/create-test-with-ai.mp4"
              muted
              loop
              preload="metadata"
              playsInline
              aria-label="Video minh họa Trợ lý A.I hỗ trợ soạn đề thi tự động"
            />
          </div>

          <div
            className="pointer-events-none absolute -bottom-6 left-1/2 h-12 w-3/4 -translate-x-1/2 rounded-full bg-[#D53C4B]/10 blur-[40px]"
            aria-hidden
          />
        </motion.div>

        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:mt-12"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={isInView ? { opacity: 1 } : undefined}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {highlightPills.map((text, i) => (
            <motion.span
              key={text}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : undefined}
              transition={{
                duration: 0.5,
                delay: 0.7 + i * 0.1,
                ease: "easeOut",
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D53C4B]" />
              {text}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
