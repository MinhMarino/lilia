# Giai đoạn 1: Cài đặt các thành phần phụ thuộc (dependencies)
FROM node:20-alpine AS deps
# Cần libc6-compat cho một số thư viện Node.js hoạt động trên Alpine Linux
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# Giai đoạn 2: Build dự án
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Tắt telemetry để tăng tốc quá trình build
ENV NEXT_TELEMETRY_DISABLED 1
RUN npm run build

# Giai đoạn 3: Hình ảnh chạy thực tế (Production image)
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

# Tạo người dùng hệ thống bảo mật để chạy app thay vì dùng root
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Thiết lập quyền hạn chính xác cho bộ nhớ đệm
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Tận dụng tính năng output standalone để giảm kích thước image còn ~100-150MB
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000
ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# server.js được tạo ra bởi lệnh build ở chế độ standalone
CMD ["node", "server.js"]
