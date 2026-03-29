export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-[#D53C4B]/20 bg-[#fffaf1]">
      <div className="mx-auto max-w-[1440px] px-4 py-10 text-center sm:px-6 lg:px-8 xl:px-[104px]">
        <p className="mx-auto max-w-4xl text-base font-medium leading-relaxed text-[var(--foreground)] sm:text-lg">
          Cùng Lilia, cùng đất nước chinh phục hành trình số hóa trong kỷ nguyên vươn mình.
        </p>
        <p className="mt-3 text-base text-[var(--foreground)]">
          email:{" "}
          <a className="font-semibold text-[#D53C4B] hover:underline" href="mailto:contact@lilia.vn">
            contact@lilia.vn
          </a>
        </p>
        <p className="mt-3 text-sm font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
          LILIA JSC. 2026 copyright
        </p>
      </div>
    </footer>
  );
}
