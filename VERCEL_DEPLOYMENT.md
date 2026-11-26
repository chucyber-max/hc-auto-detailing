# HƯỚNG DẪN TRIỂN KHAI VÀ DEPLOY LÊN VERCEL
## DỰ ÁN: HC AUTO DETAILING LANDING PAGE

Trang web Landing Page giới thiệu dịch vụ chăm sóc xe chuyên nghiệp **HC Auto Detailing** được xây dựng trên nền tảng **Next.js 16 (App Router)**, **Tailwind CSS**, và **Lucide Icons**, tối ưu 100% SEO địa phương và responsive hoàn hảo trên mọi thiết bị di động cũng như máy tính để bàn.

---

### 1. Cách 1: Triển khai trực tiếp qua GitHub và Vercel Dashboard (Khuyên dùng)

1. **Đẩy mã nguồn lên GitHub**:
   ```bash
   git add .
   git commit -m "feat: complete HC Auto Detailing landing page"
   git branch -M main
   git remote add origin https://github.com/<tai-khoan-cua-ban>/hcauto-detailing.git
   git push -u origin main
   ```

2. **Kết nối và Deploy trên Vercel**:
   - Truy cập [https://vercel.com](https://vercel.com) và đăng nhập bằng tài khoản GitHub.
   - Nhấn **"Add New..."** -> Chọn **"Project"**.
   - Chọn kho lưu trữ `hcauto-detailing` vừa đẩy lên.
   - Tại mục **Framework Preset**, Vercel sẽ tự động nhận diện là **Next.js**.
   - **Build Command**: `pnpm run build` (hoặc `next build --webpack`).
   - Nhấn **Deploy**. Chỉ sau khoảng 1 - 2 phút, trang web sẽ chính thức online với chứng chỉ SSL HTTPS miễn phí trọn đời.

---

### 2. Cách 2: Deploy bằng Vercel CLI từ máy tính cá nhân

1. Cài đặt Vercel CLI (nếu chưa có):
   ```bash
   npm i -g vercel
   ```

2. Đăng nhập và chạy lệnh deploy:
   ```bash
   vercel login
   vercel --prod
   ```

---

### 3. Cấu Trúc Các Tệp Tin Chính

```
HCAUTO/
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout, Google Fonts (Plus Jakarta Sans, Be Vietnam Pro), SEO Metadata & JSON-LD
│   │   ├── page.tsx           # Trang chủ ghép nối toàn bộ các Section
│   │   ├── globals.css        # Tailwind CSS, Dark mode theme, hiệu ứng glow & glassmorphism
│   │   ├── robots.ts          # Cấu hình tự động robots.txt chuẩn SEO Google
│   │   └── sitemap.ts         # Cấu hình tự động sitemap.xml chuẩn Google Index
│   ├── components/
│   │   ├── Navbar.tsx         # Header cố định (Sticky), Logo, Menu điều hướng, Nút gọi ngay
│   │   ├── Hero.tsx           # Banner chính, slogan, CTA Hotline & Zalo/Facebook
│   │   ├── BrandStrip.tsx     # Dải thương hiệu hóa chất: Koch-Chemie (Đức), E-SHIELD, HG Chemical
│   │   ├── ServicesGrid.tsx   # Lưới 3 cột danh mục dịch vụ chi tiết (Không hiển thị giá, có nút Tư Vấn)
│   │   ├── DetailingProcess.tsx # Quy trình 5 bước kỹ thuật chuẩn detailing
│   │   ├── WhyChooseUs.tsx    # 4 Cam kết vàng về chất lượng dịch vụ
│   │   ├── LocationMap.tsx    # Địa chỉ, giờ mở cửa, nhúng Google Maps iframe & nút chỉ đường
│   │   ├── Footer.tsx         # Chân trang đầy đủ thông tin thương hiệu, bản quyền
│   │   ├── FloatingContact.tsx # 3 Nút tròn nổi cố định góc dưới (Gọi điện, Chat Zalo, Fanpage Facebook)
│   │   └── BrandIcons.tsx     # Icon Facebook, Zalo chuẩn vector
├── package.json               # Cấu hình phụ thuộc dự án
├── next.config.ts             # Cấu hình Next.js
└── VERCEL_DEPLOYMENT.md       # Hướng dẫn chi tiết triển khai Vercel
```

---

### 4. Thông Tin Thương Hiệu Được Tích Hợp

- **Tên Thương Hiệu**: HC Auto Detailing - Chăm Sóc Xe Chuyên Nghiệp
- **Khẩu Hiệu / Slogan**: Chăm Xe Toàn Diện - Chuẩn Detailing
- **Địa Chỉ**: Đầu đường đôi, Chu Văn An, Tổ 1, Phường Phúc Yên, tỉnh Phú Thọ
- **Hotline / Zalo**: `0869 105 786` (Click mở cuộc gọi `tel:0869105786` hoặc Zalo `https://zalo.me/0869105786`)
- **Email**: `hcauto2025@gmail.com`
- **Facebook Fanpage**: `https://www.facebook.com/profile.php?id=61578371908119`
- **Giờ Mở Cửa**: 07:30 - 18:30 (Tất cả các ngày trong tuần)
- **Hóa Chất & Đối Tác**: Koch-Chemie (Đức), E-SHIELD, HG Chemical
