"use client";

import { AnimatePresence, motion, useInView, Variants } from "framer-motion";
import { BookOpen, CheckCircle2, Film, Headphones, ImageIcon, LayoutDashboard, Layers, PenTool } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { TypingAnimation } from "./ui/typing-animation";

function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

const BRAND_YELLOW = "#FFFD8D";
const ACCENT_RUST = "#B7410E";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.21, 0.47, 0.32, 0.98] as any,
    },
  },
};

const floatVariants: Variants = {
  animate: {
    y: [0, -8, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut" as any,
    },
  },
};

type FeatureRowProps = {
  title: string;
  description: string;
  imageLabel?: string;
  imageOnLeft?: boolean;
  extraContent?: React.ReactNode;
  media?: React.ReactNode;
  icon?: React.ReactNode;
};

function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div className="h-full min-h-[280px] w-full rounded-2xl border border-zinc-200 bg-zinc-200/80 p-5 shadow-sm sm:min-h-[330px] lg:min-h-[36dvh]">
      <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-zinc-400 bg-zinc-300/70 p-4">
        <p className="text-center text-sm font-semibold text-zinc-700 sm:text-base">[IMAGE_PLACEHOLDER: {label}]</p>
      </div>
    </div>
  );
}

type ScrollAutoplayVideoProps = {
  src: string;
  ariaLabel: string;
};

function ScrollAutoplayVideo({ src, ariaLabel }: ScrollAutoplayVideoProps) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Set muted via JS to avoid SSR hydration mismatch
    node.muted = true;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry) return;

        if (entry.isIntersecting) {
          const playPromise = node.play();
          if (playPromise !== undefined) {
            playPromise.catch(() => undefined);
          }
          return;
        }

        node.pause();
      },
      { threshold: 0.45 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="w-full rounded-xl"
      src={src}
      loop
      preload="metadata"
      playsInline
      aria-label={ariaLabel}
      suppressHydrationWarning
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Laptop Media Showcase – interactive laptop mockup with tab-switch */
/* ------------------------------------------------------------------ */

type MediaTab = "video" | "audio" | "image";

const MEDIA_TABS: { key: MediaTab; label: string; icon: React.ReactNode }[] = [
  { key: "video", label: "Video", icon: <Film className="h-3 w-3" /> },
  { key: "audio", label: "Audio", icon: <Headphones className="h-3 w-3" /> },
  { key: "image", label: "Hình ảnh", icon: <ImageIcon className="h-3 w-3" /> },
];

const MEDIA_SOURCES: Record<MediaTab, { type: "video" | "image"; src: string }> = {
  video: { type: "video", src: "/videos/ques-type-video.mp4" },
  audio: { type: "video", src: "/videos/ques-type-audio.mp4" },
  image: { type: "video", src: "/videos/ques-type-image.mp4" },
};

function LaptopMediaShowcase() {
  const [activeTab, setActiveTab] = useState<MediaTab>("video");
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const containerRef = useRef<HTMLDivElement | null>(null);

  const assignVideoRef = useCallback(
    (key: string) => (el: HTMLVideoElement | null) => {
      videoRefs.current[key] = el;
      if (!el) return;
      el.muted = true;

      // Auto-play the active tab's video as soon as it mounts
      if (key === activeTab) {
        el.currentTime = 0;
        el.play().catch(() => undefined);
      } else {
        el.pause();
      }
    },
    [activeTab]
  );

  /* Pause non-active videos when tab changes */
  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([key, el]) => {
      if (!el) return;
      if (key === activeTab) {
        el.currentTime = 0;
        el.play().catch(() => undefined);
      } else {
        el.pause();
      }
    });
  }, [activeTab]);

  return (
    <div ref={containerRef} className="w-full">
      {/* ---------- Tab selector (above laptop) ---------- */}
      <div className="mx-auto mb-3 flex w-fit items-center gap-1 rounded-full bg-zinc-100 p-1 shadow-sm sm:mb-4">
        {MEDIA_TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`
              relative flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition-all duration-300 sm:gap-1.5 sm:px-4 sm:py-1.5 sm:text-xs
              ${activeTab === tab.key
                ? "text-zinc-900"
                : "text-zinc-400 hover:text-zinc-600"
              }
            `}
          >
            {activeTab === tab.key && (
              <motion.div
                layoutId="laptop-tab-pill"
                className="absolute inset-0 rounded-full bg-white shadow-md"
                transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1 sm:gap-1.5">
              {tab.icon}
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      {/* ---------- MacBook body ---------- */}
      <div className="relative mx-auto w-full max-w-[720px]">
        {/* Screen bezel – silver aluminum */}
        <div className="rounded-t-xl border-[5px] border-[#c4c4c6] bg-gradient-to-b from-[#d6d6d8] to-[#bbbbbe] p-[3px] sm:rounded-t-2xl sm:border-[8px] sm:p-1">
          {/* Camera notch */}
          <div className="mx-auto mb-[3px] h-1 w-1 rounded-full bg-[#8e8e93] sm:mb-1 sm:h-2 sm:w-2" />

          {/* Screen area */}
          <div className="relative w-full overflow-hidden rounded-[3px] bg-zinc-950 sm:rounded-md">
            {/* Media content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {MEDIA_SOURCES[activeTab].type === "video" ? (
                  <video
                    ref={assignVideoRef(activeTab)}
                    className="block w-full"
                    src={MEDIA_SOURCES[activeTab].src}
                    loop
                    playsInline
                    preload="metadata"
                    suppressHydrationWarning
                  />
                ) : (
                  <img
                    src={MEDIA_SOURCES[activeTab].src}
                    alt={`Câu hỏi dạng ${activeTab}`}
                    className="block w-full"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Laptop base / hinge – silver aluminum */}
        <div className="relative">
          <div className="mx-auto h-[10px] w-[104%] -translate-x-[2%] rounded-b-lg bg-gradient-to-b from-[#c8c8ca] via-[#d4d4d6] to-[#a8a8ab] shadow-[0_2px_8px_rgba(0,0,0,0.15)] sm:h-[14px] sm:rounded-b-xl" />
          {/* Hinge notch */}
          <div className="mx-auto mt-[-2px] h-[3px] w-12 rounded-full bg-gradient-to-r from-transparent via-[#b0b0b3] to-transparent sm:w-20" />
        </div>

        {/* Reflection / shadow underneath */}
        <div className="mx-auto mt-1 h-3 w-[85%] rounded-full bg-zinc-400/10 blur-lg" />
      </div>
    </div>
  );
}

function FeatureRow({ title, description, imageLabel, imageOnLeft = false, extraContent, media, icon }: FeatureRowProps) {
  const mounted = useMounted();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const rowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!rowRef.current) return;
    const rect = rowRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const textContent = (
    <motion.article
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="flex h-full min-h-[220px] flex-col justify-center py-8 sm:min-h-[280px] lg:min-h-[60dvh]"
    >
      <motion.div variants={itemVariants} className="mb-4 flex items-center gap-3">
        {icon && (
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 text-white shadow-lg sm:h-12 sm:w-12">
            {icon}
          </div>
        )}
        <h3 className="text-2xl font-bold leading-tight text-zinc-900 sm:text-3xl">{title}</h3>
      </motion.div>
      <motion.p variants={itemVariants} className="max-w-[540px] text-base leading-7 text-zinc-700 sm:text-lg">
        {description}
      </motion.p>
      {extraContent ? (
        <motion.div variants={itemVariants} className="mt-6">
          {extraContent}
        </motion.div>
      ) : null}
    </motion.article>
  );

  const imageContent = media ?? <ImagePlaceholder label={imageLabel ?? "Feature preview"} />;
  const gridRatioClass = imageOnLeft ? "md:grid-cols-[65%_35%]" : "md:grid-cols-[35%_65%]";

  return (
    <div 
      ref={rowRef}
      onMouseMove={handleMouseMove}
      className={`group/row relative grid items-center gap-8 md:gap-16 lg:min-h-[calc(100dvh-14rem)] ${gridRatioClass}`}
    >
      {/* Background Spotlight */}
      <div 
        className="pointer-events-none absolute -inset-24 opacity-0 transition-opacity duration-500 group-hover/row:opacity-100"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(213,60,75,0.035), transparent 40%)`,
        }}
      />

      {imageOnLeft ? (
        <>
          <motion.div
            variants={mounted ? floatVariants : undefined}
            animate={mounted ? "animate" : undefined}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group relative"
          >
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white/50 p-2 shadow-sm backdrop-blur-sm transition-all duration-700 ease-out hover:scale-[1.02] hover:shadow-[0_24px_48px_rgba(0,0,0,0.12)]">
              {/* Shine effect overlay */}
              <div className="pointer-events-none absolute -inset-px z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
              </div>
              {imageContent}
            </div>
            {/* Background ornament */}
            <div className="absolute -bottom-6 -left-6 -z-10 h-32 w-32 rounded-full bg-zinc-100 blur-3xl" />
          </motion.div>
          <div className="flex justify-center md:justify-end">{textContent}</div>
        </>
      ) : (
        <>
          <div className="flex justify-center md:justify-start">{textContent}</div>
          <motion.div
            variants={mounted ? floatVariants : undefined}
            animate={mounted ? "animate" : undefined}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group relative"
          >
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white/50 p-2 shadow-sm backdrop-blur-sm transition-all duration-700 ease-out hover:scale-[1.02] hover:shadow-[0_24px_48px_rgba(0,0,0,0.12)]">
              {/* Shine effect overlay */}
              <div className="pointer-events-none absolute -inset-px z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
              </div>
              {imageContent}
            </div>
            {/* Background ornament */}
            <div className="absolute -top-6 -right-6 -z-10 h-32 w-32 rounded-full bg-zinc-100 blur-3xl" />
          </motion.div>
        </>
      )}
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-20 sm:py-32" aria-labelledby="features-heading">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-16 px-4 sm:gap-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-zinc-500">
            Tính Năng Nổi Bật
          </span>
          <h2 id="features-heading" className="mx-auto mt-2 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-zinc-900 sm:text-5xl">
            <TypingAnimation text="Nền tảng Thi Online toàn diện cho vận hành hiện đại" delay={0.2} />
          </h2>
        </motion.div>

        <div className="flex flex-col gap-24 sm:gap-32">
          <FeatureRow
            title="Quản lý thông minh"
            description="Số hóa toàn diện quy trình quản lý hồ sơ học sinh, tự động xếp lớp. Giao diện trực quan giúp nhà trường vận hành chuyên nghiệp hơn."
            imageLabel="UI Dashboard danh sách học sinh"
            imageOnLeft
            icon={<LayoutDashboard className="h-6 w-6" />}
            media={
              <Image
                src="/images/student-board.png"
                alt="Giao diện Dashboard"
                width={2572}
                height={1468}
                className="h-auto w-full rounded-xl"
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 55vw, 760px"
              />
            }
          />

          <FeatureRow
            title="Trải nghiệm làm bài thi mượt mà"
            description="Video minh họa quy trình làm bài thi trực quan, giúp thí sinh tập trung tối đa vào nội dung bài làm mà không gặp trở ngại kỹ thuật."
            icon={<BookOpen className="h-6 w-6" />}
            media={
              <ScrollAutoplayVideo
                src="/videos/student-do-test.mp4"
                ariaLabel="Video minh họa quy trình làm bài"
              />
            }
          />

          <FeatureRow
            title="Công thức thông minh"
            description="Nhập liệu các biểu thức toán, hóa, lý phức tạp một cách nhanh chóng với bộ gõ thông minh, hiển thị trực quan ngay khi nhập."
            imageOnLeft
            icon={<PenTool className="h-6 w-6" />}
            media={
              <ScrollAutoplayVideo
                src="/videos/student-ans-feat.mp4"
                ariaLabel="Video nhập công thức"
              />
            }
          />

          <FeatureRow
            title="Hệ thống câu hỏi đa dạng"
            description="Hỗ trợ câu hỏi dạng Video, Audio, Hình ảnh và Sơ đồ hình học trực quan. Đáp ứng đầy đủ nhu cầu số hóa đề thi cho mọi môn học từ Ngoại ngữ đến Khoa học tự nhiên."
            icon={<Layers className="h-6 w-6" />}
            media={<LaptopMediaShowcase />}
          />

          <FeatureRow
            title="Nhận xét & Đánh giá chi tiết"
            description="Sau khi nộp bài, học sinh nhận được góp ý chi tiết từ giáo viên, giúp các em nhận ra điểm yếu và cải thiện kết quả học tập."
            imageOnLeft
            icon={<CheckCircle2 className="h-6 w-6" />}
            media={
              <ScrollAutoplayVideo
                src="/videos/student-view-test.mp4"
                ariaLabel="Video nhận xét giáo viên"
              />
            }
          />
        </div>
      </div>
    </section>
  );
}
