import React from 'react';
import { Key, ShieldCheck, Database } from 'lucide-react';

export default function PromptEditor({ apiKey, setApiKey, ragContext, setRagContext }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1.5rem' }}>
      
      <div className="input-group">
        <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Key size={16} /> Model AI
        </label>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.75rem 1rem',
          background: 'var(--bg-color-secondary)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)',
          fontSize: '0.875rem'
        }}>
          <span style={{ fontWeight: 600 }}>gpt-4o-mini</span>
          <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', background: 'rgba(16, 185, 129, 0.2)', color: '#10b981', borderRadius: '4px' }}>ENV Secure</span>
        </div>
      </div>

      <div style={{ 
        padding: '1rem', 
        background: 'rgba(16, 185, 129, 0.1)', 
        borderRadius: 'var(--radius-md)',
        border: '1px solid rgba(16, 185, 129, 0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10b981', marginBottom: '0.5rem' }}>
          <ShieldCheck size={18} />
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600 }}>System Prompt đã khóa</h3>
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          Prompt nội bộ đã được cấu hình ẩn. AI được yêu cầu CHỈ trả lời dựa trên nội dung RAG cung cấp.
        </p>
      </div>

      <div className="input-group" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Database size={16} /> Giả lập RAG Context
        </label>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
          Dán một đoạn văn bản (từ file PDF) vào đây để giả lập việc Vector Database trả về dữ liệu context cho AI.
        </p>
        <textarea 
          className="input-field" 
          style={{ flex: 1, resize: 'none' }}
          placeholder="Ví dụ copy từ PDF: 'Lộ trình OJT gồm 3 giai đoạn: Onboarding, Build, Production...'"
          value={ragContext}
          onChange={(e) => setRagContext(e.target.value)}
        ></textarea>
      </div>

    </div>
  );
}
