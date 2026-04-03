"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { TypingAnimation } from "./ui/typing-animation";

type FeatureItem = {
  label: string;
  description: string;
};

type FeatureCard = {
  title: string;
  objective: string;
  items: FeatureItem[];
};

const featureCards: FeatureCard[] = [
  {
    title: "Giám sát & chống gian lận thông minh",
    objective: "Đảm bảo kỳ thi công bằng.",
    items: [
      {
        label: "Xáo trộn đa tầng",
        description: "Tự động đổi thứ tự câu hỏi và đáp án cho từng thí sinh.",
      },
      {
        label: "Chống sao chép & Chuyển tab",
        description: "Cảnh báo hoặc đình chỉ khi phát hiện rời màn hình thi.",
      },
      {
        label: "Giám sát hành vi AI",
        description: "Phát hiện hành vi bất thường qua log tương tác.",
      },
      {
        label: "Khóa trình duyệt (Safe Browser)",
        description: "Giới hạn truy cập ứng dụng khác trong lúc thi.",
      },
    ],
  },
  {
    title: "Hiệu năng cao & chịu tải lớn",
    objective: "Giữ hệ thống ổn định giờ cao điểm.",
    items: [
      {
        label: "Nộp bài đồng thời",
        description: "Xử lý nhiều lượt nộp cùng lúc bằng cơ chế hàng đợi.",
      },
      {
        label: "Tự động lưu bài",
        description: "Đồng bộ định kỳ để hạn chế mất dữ liệu khi sự cố.",
      },
      {
        label: "Cân bằng tải",
        description: "Phân phối truy cập qua nhiều máy chủ để giữ tốc độ ổn định.",
      },
      {
        label: "CDN Đa vùng",
        description: "Tăng tốc tải đề và tài nguyên ở nhiều khu vực.",
      },
    ],
  },
  {
    title: "Quản trị dữ liệu & phục hồi sự cố",
    objective: "Vận hành an toàn trong mọi tình huống.",
    items: [
      {
        label: "Truy vết lịch sử",
        description: "Lưu đầy đủ các mốc thao tác trong bài thi.",
      },
      {
        label: "Tái hiện bài thi",
        description: "Xem lại toàn bộ quá trình làm bài theo timeline.",
      },
      {
        label: "Phục hồi sau sự cố",
        description: "Khôi phục bài thi từ điểm gần nhất khi gặp sự cố.",
      },
      {
        label: "Báo cáo phân tích",
        description: "Xuất nhanh phổ điểm, độ khó câu hỏi và hiệu suất làm bài.",
      },
    ],
  },
];

export function ExamOpsFeatures() {
  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      mirror: false,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });

    AOS.refresh();
  }, []);

  return (
    <section id="operations" className="bg-zinc-50 py-16 sm:py-20" aria-labelledby="exam-ops-features-heading">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div data-aos="zoom-in-up" data-aos-duration="1000">
          <h2 id="exam-ops-features-heading" className="mt-4 text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl text-center">
            <TypingAnimation text="Bộ năng lực đảm bảo kỳ thi an toàn, ổn định và minh bạch" delay={0.2} />
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {featureCards.map((card, cardIndex) => (
            <article
              key={card.title}
              data-aos={cardIndex % 2 === 0 ? "fade-up-right" : "fade-up-left"}
              data-aos-delay={cardIndex * 140}
              data-aos-duration="850"
              className="ops-card group rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <h3
                data-aos="fade-right"
                data-aos-delay={cardIndex * 140 + 80}
                className="mt-4 text-xl font-bold leading-snug text-zinc-900 transition-colors duration-500 group-hover:text-[var(--primary)]"
              >
                {card.title}
              </h3>
              <p
                data-aos="fade-up"
                data-aos-delay={cardIndex * 140 + 140}
                className="mt-3 rounded-xl border border-[#B7410E]/20 bg-[#FFFD8D]/45 p-3 text-sm font-medium text-zinc-800 transition-all duration-500 ease-out group-hover:border-[#B7410E]/35 group-hover:bg-[#FFFD8D]/70"
              >
                <span className="font-bold">Mục tiêu:</span> {card.objective}
              </p>

              <ul className="mt-5 space-y-3">
                {card.items.map((item, itemIndex) => (
                  <li
                    key={item.label}
                    data-aos={itemIndex % 2 === 0 ? "fade-right" : "fade-left"}
                    data-aos-delay={cardIndex * 140 + 200 + itemIndex * 70}
                    className="ops-item rounded-xl border border-zinc-200 bg-zinc-50 p-3"
                  >
                    <p className="text-sm font-semibold text-zinc-900">{item.label}</p>
                    <p className="mt-1 text-sm leading-6 text-zinc-700">{item.description}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
