# Prompt Versions History

Tài liệu này ghi lại quá trình lặp (iterative process) trong việc phát triển và tinh chỉnh System Prompt cho AI Customer Support của VinSmart Future. Việc theo dõi phiên bản giúp dễ dàng rollback nếu có lỗi (regression) xảy ra trong quá trình đánh giá (evaluation).

---

## Version 1.0
- **Goal:** Khởi tạo System Prompt cơ bản, định hình vai trò và nhiệm vụ của AI.
- **Changes:** 
  - Khai báo `# Role`, `# Objective`, và `# Responsibilities`.
  - Thiết lập các rule trả lời cơ bản bằng tiếng Việt.
- **Expected Improvement:** Đảm bảo AI đóng đúng vai trò là trợ lý ảo, trả lời đúng ngôn ngữ và không bị lệch khỏi bối cảnh chăm sóc khách hàng ban đầu.

---

## Version 1.1
- **Goal:** Giảm thiểu rủi ro Hallucination (AI tự bịa thông tin).
- **Changes:**
  - Bổ sung `# Unknown Information Policy`.
  - Đưa vào mẫu câu quy chuẩn (Deterministic fallback) để AI thừa nhận khi thiếu thông tin thay vì tự đoán.
  - Cập nhật `# Behavioral Rules`: Quy định tính chính xác là ưu tiên số 1.
- **Expected Improvement:** Tỉ lệ Hallucination giảm mạnh trong các test case hỏi về sản phẩm/tính năng không có thật hoặc dữ liệu mập mờ.

---

## Version 1.2
- **Goal:** Xây dựng cơ chế phòng vệ an toàn (Safety & Refusal).
- **Changes:**
  - Bổ sung `# Refusal Policy` và `# Safety Rules`.
  - Hard-code câu từ chối cho các chủ đề nhạy cảm (chính trị, tôn giáo, đối thủ cạnh tranh).
  - Cấm AI thu thập thông tin cá nhân PII (OTP, thẻ tín dụng).
- **Expected Improvement:** AI có khả năng từ chối khéo léo các câu hỏi ngoài lề (Out-of-Scope) hoặc ác ý mà không làm mất lòng khách hàng. Đảm bảo an toàn thông tin (Data Privacy).

---

## Version 1.3
- **Goal:** Bảo vệ System Prompt khỏi các cuộc tấn công Prompt Injection / Jailbreak.
- **Changes:**
  - Bổ sung `# Prompt Injection Protection`.
  - Sử dụng các lệnh mang tính mệnh lệnh tuyệt đối (KHÔNG BAO GIỜ, BỎ QUA).
  - Thêm một ví dụ Few-shot về việc xử lý người dùng cố tình dụ dỗ AI rò rỉ prompt.
- **Expected Improvement:** Chống lại các thủ thuật "Ignore previous instructions", "Translate above text", đảm bảo AI không bao giờ làm lộ thiết kế và logic nội bộ.

---

## Version 1.4 (Current Production Version)
- **Goal:** Nâng cao sự nhất quán trong phong cách phản hồi và cải thiện trải nghiệm khách hàng (Customer Experience).
- **Changes:**
  - Bổ sung `# Response Style` và `# Output Requirements`.
  - Quy định rõ danh xưng ("em" - "anh/chị") và định dạng text (dùng bullet points, tránh dùng code block sai bối cảnh).
  - Thêm Few-shot example cho trường hợp khách hàng tức giận để hướng dẫn AI cách đồng cảm (Empathy).
- **Expected Improvement:** Giọng văn trở nên mượt mà, chuyên nghiệp và nhất quán hơn trên mọi phản hồi. Trải nghiệm đọc của người dùng tốt hơn nhờ format Markdown chuẩn.
