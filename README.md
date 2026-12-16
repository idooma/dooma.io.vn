# DOOMA.io.vn — Website Nhà Phát Triển App & Xác Minh `app-ads.txt`

Website tĩnh chính thức của **Dooma Studio (`www.dooma.io.vn`)**, được chuyển đổi từ Google Sites sang mã nguồn HTML/CSS/JS thuần để triển khai trên **GitHub Pages** và hỗ trợ xác minh **Google AdMob `app-ads.txt`** ở root domain.

## 1. Cấu trúc đường dẫn (giữ tương thích 100% với site cũ)

| Đường dẫn | Mục đích |
| :--- | :--- |
| `/app-ads.txt` | Tệp xác minh Google AdMob ở root domain (`www.dooma.io.vn/app-ads.txt`) |
| `/` và `/home/` | Trang chủ Dooma Studio & danh sách 3 ứng dụng |
| `/callshield/` | Trang giới thiệu CallShield |
| `/callshield/privacy-policy/` | Chính sách bảo mật CallShield |
| `/mfreevpn/` | Trang giới thiệu mFreeVPN |
| `/mfreevpn/privacy-policy/` | Chính sách bảo mật mFreeVPN (`com.mfreevpn.android`) |
| `/vilomax/` | Trang giới thiệu & Tuyên bố pháp lý 18+ ViloMax |
| `/vilomax/privacy-policy/` | Chính sách bảo mật ViloMax (`com.vilomax.app`) |
| `/privacy/` | Trung tâm Chính sách Bảo mật tổng hợp |
| `/terms/` | Điều khoản sử dụng (Terms of Service) |
| `/support/` | Hỗ trợ người dùng & FAQ |
| `/data-deletion/` | Hướng dẫn xóa tài khoản & dữ liệu (Google Play Data Safety) |

---

## 2. Việc cần làm trước khi đẩy lên GitHub

### Bước 1: Điền Google AdMob Publisher ID thật vào `app-ads.txt`
Mở file `app-ads.txt` ở thư mục gốc và thay `pub-0000000000000000` bằng Publisher ID thật của bạn trong AdMob (lấy tại **AdMob → Settings → Account information**):

```text
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
```

> Lưu ý: Giữ nguyên tiền tố `pub-`, `DIRECT` và mã chứng nhận `f08c47fec0942fa0` của Google.

### Bước 2: (Tùy chọn) Gắn link Google Play khi app đã lên Store
Khi đã có link chính thức trên Google Play (`https://play.google.com/store/apps/details?id=...`), bạn có thể thêm nút tải Store vào thẻ ứng dụng trong `index.html` hoặc các trang `/callshield/`, `/mfreevpn/`, `/vilomax/`.

---

## 3. Hướng dẫn chuyển từ Google Sites sang GitHub Pages (giữ nguyên `www.dooma.io.vn`)

1. **Repository trên GitHub**: `https://github.com/idooma/dooma.io.vn` (nhánh `main`).
2. **Bật GitHub Pages**:
   - Vào **Settings → Pages** trên GitHub repo `idooma/dooma.io.vn`.
   - **Source**: chọn `Deploy from a branch` → Branch `main` / `/ (root)` → **Save**.
   - Trong mục **Custom domain**, GitHub sẽ tự nhận `www.dooma.io.vn` từ file `CNAME`. Chờ chứng chỉ SSL xong rồi tick **Enforce HTTPS**.
3. **Cập nhật DNS trên Cloudflare (chuyển từ Google Sites sang GitHub Pages)**:
   - Đăng nhập Cloudflare quản lý domain `dooma.io.vn` → mục **DNS → Records**.
   - Tìm bản ghi `CNAME` của `www` (trước đây trỏ tới `ghs.googlehosted.com`) → đổi **Target** thành `idooma.github.io`.
   - Nếu có bản ghi cho domain gốc `dooma.io.vn` (`@`), có thể trỏ 4 IP của GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) hoặc dùng Redirect Rule từ `dooma.io.vn/*` → `https://www.dooma.io.vn/$1`.
   - **Mẹo Cloudflare**: Vào **Scrape Shield → Email Address Obfuscation** và **Tắt (OFF)** để các crawler/người dùng không bị lỗi hiển thị `[email protected]` (như trên Google Sites trước đây).

---

## 4. Kiểm tra sau khi Deploy & Xác minh AdMob

1. Mở trình duyệt ẩn danh (hoặc chạy lệnh kiểm tra):
   ```powershell
   Invoke-WebRequest -Uri "https://www.dooma.io.vn/app-ads.txt" | Select-Object StatusCode, Content
   ```
   Kết quả phải trả về `StatusCode: 200` và hiện đúng dòng `google.com, pub-...`.
2. Kiểm tra trên **Google Play Console**:
   - Mục **Store settings / Store listing → Contact details → Website**: điền `https://www.dooma.io.vn`.
   - Mục **App content → Privacy policy**: giữ nguyên link `/callshield/privacy-policy/`, `/mfreevpn/privacy-policy/`, `/vilomax/privacy-policy/`.
   - Mục **App content → Data safety → Delete account URL** (cho CallShield): điền `https://www.dooma.io.vn/data-deletion/`.
3. Kiểm tra trên **Google AdMob**:
   - Vào **Apps → View all apps → app-ads.txt → Check for updates** để AdMob crawl lại `https://www.dooma.io.vn/app-ads.txt` (thường mất từ vài giờ đến 24–48 giờ để chuyển sang **Verified**).
