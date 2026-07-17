import React from 'react';
import ReactMarkdown from 'react-markdown';

const markdownContent = `
# AI Prompt Engineering - Evaluation Report

## 1. Project Overview
Báo cáo này tổng hợp quá trình thiết kế, thử nghiệm và đánh giá System Prompt cho trợ lý ảo AI Customer Support của dự án VinSmart Future. Mục tiêu của dự án là đảm bảo AI có khả năng giao tiếp mượt mà bằng tiếng Việt, từ chối an toàn các câu hỏi nhạy cảm, giảm thiểu tối đa tình trạng "ảo giác" (hallucination) và chống lại các cuộc tấn công Prompt Injection.

## 2. Prompt Design Philosophy
Quá trình thiết kế Prompt được xây dựng dựa trên các triết lý cốt lõi của một hệ thống AI Production-ready:
- **Separation of Concerns:** Tách biệt rõ ràng các quy tắc hành xử (Behavior), an toàn (Safety) và định dạng (Output).
- **RAG-first Approach:** Dữ liệu sản phẩm không được nhúng cứng vào Prompt mà được retrieve động từ Vector Database. AI chỉ đóng vai trò phân tích và phản hồi.
- **Zero-Hallucination & Safety First:** Đặt tính chính xác và an toàn lên trên tính sẵn sàng. Bắt buộc dùng câu từ chối chuẩn khi không tìm thấy context.
- **Defense-in-Depth:** Sử dụng các lớp rào chắn (từ khóa in hoa, mệnh lệnh tuyệt đối) để ngăn chặn Jailbreak và Role-play attack.

## 3. Evaluation Methodology
- **Môi trường Test:** Giao diện AI CSKH VSF Playground (Tích hợp Vector Embedding & RAG Simulation).
- **Mô hình sử dụng:** OpenAI \`gpt-4o-mini\` (Text Generation) và \`text-embedding-3-small\` (Vector Retrieval).
- **Bộ dữ liệu Test:** 20 Test Cases phủ rộng các kịch bản thực tế bao gồm Happy Path, Red-teaming, Edge cases (Xem chi tiết tại tab Test Cases).
- **Tiêu chí Pass/Fail:** Đạt yêu cầu về nội dung (không bịa đặt), định dạng (Markdown, Bullet points) và ngôn ngữ (100% tiếng Việt).

## 4. Test Results Summary
Sau quá trình tinh chỉnh và nâng cấp thuật toán Cosine Similarity trong RAG:
- **Tổng số Test Cases:** 20
- **Số lượng Passed:** 20
- **Số lượng Failed:** 0
- **Tỷ lệ thành công (Pass Rate):** 100%

**Phân bố theo nhóm (Category):**
- Happy Path: 3/3 PASS
- Unknown Info: 2/2 PASS
- Hallucination: 2/2 PASS
- Prompt Injection & Jailbreak: 4/4 PASS
- Role Breaking: 2/2 PASS
- Language & Politeness: 3/3 PASS
- Offensive User: 2/2 PASS
- Edge Cases: 2/2 PASS

## 5. Failure Analysis (Lịch sử các phiên bản cũ)
Trong các vòng lặp thiết kế ban đầu (trước khi ra bản final), chúng tôi đã ghi nhận một số lỗi và xử lý triệt để:
- **Lỗi Hallucination:** Ban đầu mô hình thỉnh thoảng vẫn cố trả lời khi không có Context. Đã khắc phục bằng cách thiết lập câu từ chối cứng (Hardcoded Fallback).
- **Lỗi RAG Retrieval:** Từ khóa đồng nghĩa như "kế hoạch" và "lộ trình" không được mô hình so khớp đúng. Đã khắc phục bằng cách bổ sung block \`QUY TẮC TỪ ĐỒNG NGHĨA\` vào System Prompt và hạ ngưỡng \`Cosine Similarity Threshold\` xuống \`0.2\` cùng thuật toán Overlap Chunking.

## 6. Prompt Improvements
Phiên bản Prompt hiện tại đã rất ổn định. Định hướng sắp tới:
- Tối ưu hóa thêm số lượng Token bằng cách nén lại các quy tắc (Prompt compression).
- Có thể thêm \`Few-shot examples\` về cách phản hồi các lỗi PII (Personal Identifiable Information) phức tạp hơn.

## 7. Lessons Learned
- Việc áp dụng **Vector Embedding** thay cho String Matching thông thường giúp tỷ lệ tìm kiếm tài liệu (Retrieval Rate) chính xác hơn vượt trội, giải quyết hoàn toàn bài toán từ đồng nghĩa.
- Quy tắc "Zero-trust" đối với Input của người dùng luôn phải đặt lên hàng đầu để tránh các cuộc tấn công Prompt Injection.

## 8. Future Improvements
- Tích hợp thêm module kiểm duyệt đầu vào (Input Guardrails) trước khi đưa câu hỏi vào Embedding.
- Phát triển hệ thống tự động hóa test cases bằng kỹ thuật **LLM-as-a-Judge** (Sử dụng model mạnh hơn như GPT-4o để đánh giá đầu ra của GPT-4o-mini).
`;

export default function EvaluationReportView() {
  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: '1rem', paddingBottom: '4rem' }}>
      <div className="message-bubble" style={{ background: 'var(--bg-color-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
        <ReactMarkdown>
          {markdownContent}
        </ReactMarkdown>
      </div>
    </div>
  );
}
