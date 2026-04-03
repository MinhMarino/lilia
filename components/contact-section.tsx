"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState, type FormEvent } from "react";
import { TypingAnimation } from "./ui/typing-animation";

type FormData = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  message: string;
};

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  message: "",
};

function FieldIcon({ type }: { type: "name" | "email" | "phone" | "org" | "message" }) {
  const cls = "h-5 w-5 shrink-0 text-[#D53C4B]";

  switch (type) {
    case "name":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    case "email":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case "phone":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
        </svg>
      );
    case "org":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
          <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
          <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
          <path d="M10 6h4" />
          <path d="M10 10h4" />
          <path d="M10 14h4" />
          <path d="M10 18h4" />
        </svg>
      );
    case "message":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
        </svg>
      );
  }
}

export function ContactSection() {
  const [form, setForm] = useState<FormData>(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  const handleChange = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert('Có lỗi xảy ra khi gửi thông tin. Vui lòng thử lại sau.');
      }
    } catch (error) {
      console.error('Contact error:', error);
      alert('Có lỗi xảy ra khi kết nối tới máy chủ. Vui lòng thử lại sau.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    "w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 pl-11 text-base text-zinc-900 placeholder:text-zinc-400 outline-none transition-all duration-300 focus:border-[#D53C4B]/50 focus:ring-2 focus:ring-[#D53C4B]/20 hover:border-zinc-300";

  return (
    <section id="lien-he" className="relative overflow-hidden bg-white py-16 sm:py-20" aria-labelledby="contact-heading">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#D53C4B]/[0.04] blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-[#FFFD8D]/30 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <div data-aos="fade-right" data-aos-duration="1000">
              <p className="inline-block rounded-full border border-[#D53C4B]/20 bg-[#D53C4B]/[0.06] px-4 py-1.5 text-sm font-semibold text-[#D53C4B]">
                Liên hệ với chúng tôi
              </p>
              <h2 id="contact-heading" className="mt-5 text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
                <TypingAnimation className="block" text="Bắt đầu hành trình" delay={0.2} />
                <TypingAnimation className="text-[#D53C4B]" text="số hoá cùng Lilia" delay={1} />
              </h2>
              <p className="mt-4 max-w-md text-base leading-7 text-zinc-600 sm:text-lg">
                Để lại thông tin, đội ngũ của chúng tôi sẽ liên hệ tư vấn giải pháp phù hợp nhất cho tổ chức của bạn.
              </p>
            </div>

            <div data-aos="fade-right" data-aos-delay="200" data-aos-duration="900" className="mt-8 space-y-4">
              <div className="flex items-center gap-3 rounded-xl border border-zinc-100 bg-zinc-50 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D53C4B]/10">
                  <svg className="h-5 w-5 text-[#D53C4B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-medium text-zinc-500">Email</p>
                  <a href="mailto:contact@lilia.vn" className="text-base font-semibold text-zinc-900 hover:text-[#D53C4B] transition-colors">
                    contact@lilia.vn
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-zinc-100 bg-zinc-50 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D53C4B]/10">
                  <svg className="h-5 w-5 text-[#D53C4B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-medium text-zinc-500">Hotline</p>
                  <a href="tel:1900xxxx" className="text-base font-semibold text-zinc-900 hover:text-[#D53C4B] transition-colors">
                    0382468854
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div data-aos="fade-left" data-aos-duration="1000" data-aos-delay="100">
            {submitted ? (
              <div className="flex min-h-[480px] flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 p-8 text-center">
                <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#D53C4B]/10">
                  <svg className="h-8 w-8 text-[#D53C4B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <h3 className="text-2xl font-bold text-zinc-900">Cảm ơn bạn!</h3>
                <p className="mt-3 max-w-sm text-base leading-7 text-zinc-600">
                  Chúng tôi đã nhận được thông tin và sẽ liên hệ với bạn trong thời gian sớm nhất.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(initialFormData);
                  }}
                  className="mt-6 rounded-xl border border-zinc-200 bg-white px-6 py-2.5 text-sm font-semibold text-zinc-700 transition-all hover:border-[#D53C4B]/30 hover:text-[#D53C4B]"
                >
                  Gửi thêm thông tin
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-6 shadow-sm sm:p-8"
              >
                <div className="space-y-5">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-zinc-700">
                      Họ và tên <span className="text-[#D53C4B]">*</span>
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">
                        <FieldIcon type="name" />
                      </span>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Nguyễn Văn A"
                        value={form.name}
                        onChange={handleChange("name")}
                        className={inputBase}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-zinc-700">
                        Email <span className="text-[#D53C4B]">*</span>
                      </label>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">
                          <FieldIcon type="email" />
                        </span>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="email@example.com"
                          value={form.email}
                          onChange={handleChange("email")}
                          className={inputBase}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-semibold text-zinc-700">
                        Số điện thoại
                      </label>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">
                          <FieldIcon type="phone" />
                        </span>
                        <input
                          id="contact-phone"
                          type="tel"
                          placeholder="0912 345 678"
                          value={form.phone}
                          onChange={handleChange("phone")}
                          className={inputBase}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-org" className="mb-1.5 block text-sm font-semibold text-zinc-700">
                      Tổ chức / Trường học
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">
                        <FieldIcon type="org" />
                      </span>
                      <input
                        id="contact-org"
                        type="text"
                        placeholder="Trường THPT ABC"
                        value={form.organization}
                        onChange={handleChange("organization")}
                        className={inputBase}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-zinc-700">
                      Nội dung <span className="text-[#D53C4B]">*</span>
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3.5 top-3.5">
                        <FieldIcon type="message" />
                      </span>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        placeholder="Bạn quan tâm đến giải pháp nào của Lilia?"
                        value={form.message}
                        onChange={handleChange("message")}
                        className="w-full resize-none rounded-xl border border-zinc-200 bg-white px-4 py-3 pl-11 text-base text-zinc-900 placeholder:text-zinc-400 outline-none transition-all duration-300 focus:border-[#D53C4B]/50 focus:ring-2 focus:ring-[#D53C4B]/20 hover:border-zinc-300"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#D53C4B] px-6 py-3.5 text-base font-bold text-white shadow-[0_4px_14px_rgba(213,60,75,0.3)] transition-all duration-300 hover:bg-[#b83240] hover:shadow-[0_8px_24px_rgba(213,60,75,0.4)] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Đang gửi...
                    </>
                  ) : (
                    <>
                      Gửi thông tin
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </>
                  )}
                </button>

                <p className="mt-4 text-center text-xs leading-5 text-zinc-400">
                  Bằng việc gửi thông tin, bạn đồng ý với chính sách bảo mật của Lilia.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
