# AI CSKH VSF - RAG Playground

Giao diện giả lập hệ thống RAG (Retrieval-Augmented Generation) cho Trợ lý AI Chăm sóc Khách hàng của VinSmart Future.

## Hướng dẫn chạy Local (Phát triển)

1. Cài đặt thư viện:
   ```bash
   npm install
   ```

2. Cấu hình API Key:
   - Tạo file `.env` từ `.env.example`:
     ```bash
     cp .env.example .env
     ```
   - Điền OpenAI API Key của bạn vào biến `VITE_OPENAI_API_KEY`. (Lưu ý: API Key phải bắt đầu bằng `sk-` và có quyền sử dụng model `gpt-4o-mini` cũng như `text-embedding-3-small`).

3. Chạy server phát triển:
   ```bash
   npm run dev
   ```

---

## 🚀 Hướng dẫn Deploy lên Cloudflare Pages

Dự án này là một Single Page Application (SPA) viết bằng React (Vite), hoàn toàn tương thích và dễ dàng deploy miễn phí lên **Cloudflare Pages**.

### Bước 1: Chuẩn bị Source Code
Đẩy toàn bộ source code của bạn (bao gồm thư mục `playground`) lên một repository trên GitHub hoặc GitLab.

### Bước 2: Tạo Project trên Cloudflare
1. Đăng nhập vào [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Chọn **Workers & Pages** ở menu bên trái -> Bấm **Create application** -> Chuyển sang tab **Pages** -> Chọn **Connect to Git**.
3. Kết nối với tài khoản GitHub/GitLab của bạn và chọn Repository vừa tạo.

### Bước 3: Cấu hình Build & Deploy
Tại bước "Set up builds and deployments", điền cấu hình như sau:

- **Framework preset**: `Vite` (hoặc `None`)
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Root directory** (Quan trọng): Điền `playground` (nếu thư mục `playground` nằm trong thư mục gốc của repo). Nếu repo của bạn chỉ chứa mỗi thư mục `playground` thì để trống.

### Bước 4: Cấu hình Biến môi trường (Environment Variables)
**⚠️ ĐÂY LÀ BƯỚC BẮT BUỘC ĐỂ ỨNG DỤNG CHẠY ĐƯỢC.**
Mở rộng phần **Environment variables (advanced)** và thêm biến sau:

| Variable name | Value |
| :--- | :--- |
| `VITE_OPENAI_API_KEY` | `sk-proj-xxxxxxxxxxxxxxxxxxxx` (API Key của bạn) |

> 🚨 **CẢNH BÁO BẢO MẬT**: Việc đưa API Key vào biến `VITE_` đồng nghĩa với việc API Key sẽ bị public trên trình duyệt của người dùng (bất kỳ ai biết Inspect Element đều có thể lấy được). Chỉ sử dụng cách này để nộp bài hoặc làm Demo nội bộ. KHÔNG áp dụng cho sản phẩm thương mại thật.

### Bước 5: Deploy
Bấm **Save and Deploy**. Chờ khoảng 1-2 phút, Cloudflare sẽ build xong và cấp cho bạn một đường link public (VD: `https://vsf-ai-cskh.pages.dev`).

Lúc này, người dùng chỉ việc vào link và chat, không cần nhập API Key hay Copy/Paste RAG Context nữa (vì mọi thứ đã được nạp sẵn mặc định trong code).
