"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const BRAND_YELLOW = "#FFFD8D";
const ACCENT_RUST = "#B7410E";

type FeatureRowProps = {
  title: string;
  description: string;
  imageLabel?: string;
  imageOnLeft?: boolean;
  extraContent?: React.ReactNode;
  media?: React.ReactNode;
};

function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div className="h-full min-h-[280px] w-full rounded-2xl border border-zinc-200 bg-zinc-200/80 p-5 shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_16px_36px_rgba(0,0,0,0.14)] sm:min-h-[330px] lg:min-h-[36dvh]">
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
      muted
      loop
      preload="metadata"
      playsInline
      aria-label={ariaLabel}
    />
  );
}

function FeatureRow({ title, description, imageLabel, imageOnLeft = false, extraContent, media }: FeatureRowProps) {
  const textContent = (
    <article className="flex h-full min-h-[360px] flex-col justify-center sm:min-h-[440px] lg:min-h-[72dvh]">
      <div className="mb-4">
        <h3 className="text-2xl font-bold leading-tight text-zinc-900 sm:text-3xl">{title}</h3>
      </div>
      <p className="mt-4 text-base leading-7 text-zinc-700 sm:text-lg">{description}</p>
      {extraContent ? <div className="mt-6">{extraContent}</div> : null}
    </article>
  );

  const imageContent = media ?? <ImagePlaceholder label={imageLabel ?? "Feature preview"} />;
  const gridRatioClass = imageOnLeft ? "md:grid-cols-[70%_30%]" : "md:grid-cols-[30%_70%]";

  return (
    <div className={`grid items-stretch gap-8 md:gap-10 lg:min-h-[calc(100dvh-11rem)] ${gridRatioClass}`}>
      {imageOnLeft ? (
        <>
          <div data-aos="fade-right" data-aos-duration="1200">
            {imageContent}
          </div>
          <div data-aos="fade-left" data-aos-delay="140" data-aos-duration="1200">
            {textContent}
          </div>
        </>
      ) : (
        <>
          <div data-aos="fade-right" data-aos-duration="1200">
            {textContent}
          </div>
          <div data-aos="fade-left" data-aos-delay="140" data-aos-duration="1200">
            {imageContent}
          </div>
        </>
      )}
    </div>
  );
}

export function FeaturesSection() {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      easing: "ease-out-cubic",
      once: true,
      offset: 90,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });

    return () => {
      AOS.refreshHard();
    };
  }, []);

  return (
    <section id="features" className="bg-white py-16 sm:py-20" aria-labelledby="features-heading">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-12 px-4 sm:gap-16 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <h2 id="features-heading" className="mt-4 text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl text-center">
            Nền tảng Thi Online toàn diện cho vận hành hiện đại
          </h2>
        </div>

        <FeatureRow
          title="Quản lý thông minh & Tổ chức chuyên nghiệp"
          description="Số hóa toàn diện quy trình quản lý hồ sơ học sinh, tự động xếp lớp. Giao diện Student POV trực quan giúp thí sinh nắm bắt danh sách bài thi sắp tới và chuẩn bị tâm thế tốt nhất."
          imageLabel="UI Dashboard danh sách học sinh & Lịch thi sắp tới"
          imageOnLeft
          media={
            <div className="w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100/80 p-2 shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_16px_36px_rgba(0,0,0,0.14)]">
              <Image
                src="/images/student-board.png"
                alt="Giao diện Student POV hiển thị danh sách học sinh và lịch thi sắp tới"
                width={2572}
                height={1468}
                className="h-auto w-full rounded-xl"
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 55vw, 760px"
              />
            </div>
          }
        />

        <FeatureRow
          title="Giao diện quản lý thân thiện"
          description="Trải nghiệm học tập giờ đây trở nên đơn giản và trực quan hơn bao giờ hết. Với giao diện thân thiện, học sinh có thể dễ dàng quản lý kho bài thi và chủ động lựa chọn nội dung ôn luyện một cách khoa học."
          media={
            <div className="w-full rounded-2xl border border-zinc-200 bg-zinc-100/80 p-2 shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_16px_36px_rgba(0,0,0,0.14)]">
              <ScrollAutoplayVideo
                src="/videos/student-do-test.mp4"
                ariaLabel="Video minh họa học sinh thao tác xem bài thi trên hệ thống"
              />
            </div>
          }
        />

        <FeatureRow
          title="Hỗ trợ nhập công thức thông minh cho mọi môn học"
          description="Không chỉ dừng lại ở các dạng câu hỏi cơ bản, hệ thống còn giúp học sinh nhập và trình bày các biểu thức toán, hoá, lý một cách nhanh chóng, trực quan và chính xác."
          imageOnLeft
          media={
            <div className="w-full rounded-2xl border border-zinc-200 bg-zinc-100/80 p-2 shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_16px_36px_rgba(0,0,0,0.14)]">
              <ScrollAutoplayVideo
                src="/videos/student-ans-feat.mp4"
                ariaLabel="Video minh họa nhập công thức thông minh"
              />
            </div>
          }
        />

        <FeatureRow
          title="Xem lại chi tiết bài làm và nhận xét từ giáo viên"
          description="Sau mỗi bài kiểm tra, học sinh có thể mở lại toàn bộ bài đã làm để xem chi tiết câu trả lời, kết quả và nhận xét từ giáo viên. Trải nghiệm tập trung trên một màn hình giúp các em hiểu rõ điểm mạnh, điểm cần cải thiện và chủ động ôn tập hiệu quả hơn."
          media={
            <div className="w-full rounded-2xl border border-zinc-200 bg-zinc-100/80 p-2 shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_16px_36px_rgba(0,0,0,0.14)]">
              <ScrollAutoplayVideo
                src="/videos/student-view-test.mp4"
                ariaLabel="Video minh họa học sinh xem lại chi tiết bài kiểm tra và nhận xét của giáo viên"
              />
            </div>
          }
        />
      </div>
    </section>
  );
}
