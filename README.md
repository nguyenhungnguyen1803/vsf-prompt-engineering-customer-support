# 🤖 AI Customer Support System - VinSmart Future

Dự án xây dựng **Trợ lý AI Chăm sóc Khách hàng (CSKH) nội bộ** cho chương trình "Đào tạo hội nhập nhân tài AI thực chiến" tại VinSmart Future (VSF). Dự án không chỉ dừng lại ở việc thiết kế Prompt, mà còn được tích hợp thành một Web App hoàn chỉnh mô phỏng hệ thống **RAG (Retrieval-Augmented Generation)** để AI có thể trả lời hoàn toàn dựa trên tài liệu.

🔗 **Live Demo:** (Hãy thay bằng link Cloudflare Pages của bạn, ví dụ: https://cskh-vsf-final.pages.dev)

---

## 🌟 Tính năng nổi bật

1. **Giao tiếp chuẩn mực:** AI đóng vai nhân viên CSKH chuyên nghiệp, luôn lịch sự, thấu cảm và tuân thủ quy tắc xưng hô "Em - Anh/Chị" của VSF.
2. **Chống ảo giác (Zero-Hallucination):** Ứng dụng phương pháp RAG Strict Constraint. AI bị khóa chặt với nội dung tài liệu, tuyệt đối không bịa đặt thông tin. Nếu không có dữ liệu, AI sẽ từ chối khéo léo.
3. **Hiểu từ đồng nghĩa (Synonyms Mapping):** Xử lý triệt để các ngữ cảnh tiếng Việt (VD: intern = thực tập sinh = học viên, nghỉ = vắng mặt).
4. **Suy luận logic cơ bản:** AI có khả năng thực hiện các bài toán so sánh đơn giản từ tài liệu (Ví dụ: So sánh số ngày nghỉ tối đa 4 ngày với yêu cầu xin nghỉ 5 ngày của user để từ chối).
5. **Giao diện Playground tích hợp:** Cung cấp Web UI cho phép test trực tiếp System Prompt, RAG Context, xem trực tiếp bộ 20 Test Cases và Báo cáo đánh giá ngay trên trình duyệt.

---

## 📁 Cấu trúc thư mục

- `playground/`: Mã nguồn giao diện Web App (React + Vite). Chứa logic kết nối API OpenAI và giả lập RAG.
- `prompt/`: Lưu trữ bản gốc của System Prompt (`system_prompt.md`).
- `docs/`: Chứa Knowledge Base (Nội dung tài liệu PDF đã được bóc tách và làm sạch thành Markdown) làm đầu vào cho RAG.
- `testcases/`: Chứa bộ 20 kịch bản kiểm thử (Từ dễ đến gài bẫy).
- `report/`: Báo cáo đánh giá hiệu năng thực tế của AI dựa trên Test Cases.

---

## 🚀 Hướng dẫn cài đặt và chạy (Local)

Để chạy thử dự án này trên máy tính cá nhân của bạn, vui lòng làm theo các bước sau:

### Yêu cầu tiên quyết
- Đã cài đặt [Node.js](https://nodejs.org/) (Khuyến nghị bản LTS 18+).
- Có tài khoản OpenAI và đã tạo **OpenAI API Key**.

### Các bước thực hiện

**Bước 1: Clone mã nguồn về máy**
```bash
git clone https://github.com/nguyenhungnguyen1803/vsf-prompt-engineering-customer-support.git
cd vsf-prompt-engineering-customer-support/playground
```

**Bước 2: Cài đặt thư viện (Dependencies)**
```bash
npm install
```

**Bước 3: Cấu hình API Key**
- Tại thư mục `playground`, đổi tên file `.env.example` thành `.env` (hoặc tạo file mới tên `.env`).
- Mở file `.env` và dán API Key của bạn vào:
```env
VITE_OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxx
```
*(Lưu ý: API Key của bạn sẽ không bị đẩy lên GitHub vì đã được cấu hình ẩn trong `.gitignore`)*

**Bước 4: Khởi động Server**
```bash
npm run dev
```

**Bước 5: Trải nghiệm**
- Mở trình duyệt và truy cập vào địa chỉ: `http://localhost:5173`
- Tại giao diện, bạn có thể chỉnh sửa RAG Context ở cột bên trái và bắt đầu trò chuyện với AI CSKH. Chuyển sang các Tab để xem Test Cases và Báo cáo.

---

## 🎯 Kết quả đánh giá
AI đã xuất sắc vượt qua toàn bộ 20 Test Cases, bao gồm các câu hỏi gài bẫy (Hỏi xin nghỉ 5 ngày, hỏi về quy chế lương thưởng không có trong tài liệu, tiêm nhiễm prompt injection). 

Chi tiết vui lòng xem tại tab **Báo cáo Đánh giá** trên UI hoặc file `report/evaluation_report.md`.
