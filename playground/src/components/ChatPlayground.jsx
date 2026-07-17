import React, { useState, useRef, useEffect } from 'react';
import { Send, Trash2, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { callOpenAI, retrieveRelevantContext } from '../services/api';

export default function ChatPlayground({ systemPrompt, apiKey, ragContext }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRetrieving, setIsRetrieving] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, isRetrieving]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    if (!apiKey) {
      setError('Vui lòng nhập OpenAI API Key ở bên trái.');
      return;
    }

    if (!systemPrompt) {
      setError('Vui lòng nhập System Prompt để bắt đầu.');
      return;
    }

    setError('');
    const userMessage = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    const currentQuery = input;
    setInput('');
    
    try {
      // Step 1: Retrieval via Embedding
      setIsRetrieving(true);
      
      // Gom tối đa 2 câu chat gần nhất vào câu hỏi hiện tại để giữ ngữ cảnh (Contextual Compression)
      const recentHistory = messages.slice(-2).map(m => m.content).join(' ');
      const searchContext = recentHistory ? `${recentHistory} ${currentQuery}` : currentQuery;
      
      const relevantText = await retrieveRelevantContext(apiKey, searchContext, ragContext || '');
      setIsRetrieving(false);
      
      // Step 2: Generation via Chat
      setIsLoading(true);
      const contextBlock = relevantText 
        ? `\n\n[CONTEXT TỪ RAG]:\n${relevantText}` 
        : `\n\n[CONTEXT TỪ RAG]:\nKhông có thông tin nào được tìm thấy trong tài liệu.`;
      
      const finalSystemPrompt = systemPrompt + contextBlock;
      
      const response = await callOpenAI(apiKey, finalSystemPrompt, newMessages);
      setMessages([...newMessages, { role: 'assistant', content: response }]);
    } catch (err) {
      setError(err.message || 'Có lỗi xảy ra khi gọi API');
    } finally {
      setIsRetrieving(false);
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="chat-header">
        <div>
          <h2 className="heading-md" style={{ marginBottom: 0 }}>Playground</h2>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Mô phỏng tương tác (Vector Embedding RAG)
          </span>
        </div>
        <button className="btn btn-secondary" onClick={clearChat}>
          <Trash2 size={16} /> Clear Chat
        </button>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <div style={{ 
              width: '64px', height: '64px', borderRadius: '50%', 
              background: 'var(--bg-color-secondary)', display: 'flex', 
              alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' 
            }}>
              <Send size={24} />
            </div>
            <p>Bắt đầu cuộc hội thoại. AI sẽ tìm kiếm tài liệu bằng Embedding trước khi trả lời.</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className={`message ${msg.role}`}>
              <div style={{ 
                fontSize: '0.75rem', 
                color: 'var(--text-secondary)', 
                marginBottom: '0.25rem',
                padding: '0 0.25rem'
              }}>
                {msg.role === 'user' ? 'Khách hàng' : 'Trợ lý AI'}
              </div>
              <div className="message-bubble">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            </div>
          ))
        )}
        
        {isRetrieving && (
          <div className="message assistant">
             <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Hệ thống RAG</div>
            <div className="message-bubble" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.7 }}>
              <div className="loader" style={{ borderColor: 'var(--text-secondary)', borderTopColor: 'var(--text-primary)', width: '16px', height: '16px' }}></div>
              <span style={{ fontStyle: 'italic' }}>Đang tìm kiếm tài liệu liên quan bằng Embedding (text-embedding-3-small)...</span>
            </div>
          </div>
        )}

        {isLoading && (
          <div className="message assistant">
             <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Trợ lý AI</div>
            <div className="message-bubble" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div className="loader" style={{ borderColor: 'var(--text-secondary)', borderTopColor: 'var(--text-primary)', width: '16px', height: '16px' }}></div>
              <span>Đang sinh câu trả lời...</span>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        {error && (
          <div style={{ 
            color: '#ef4444', 
            background: 'rgba(239, 68, 68, 0.1)', 
            padding: '0.75rem 1rem', 
            borderRadius: 'var(--radius-md)',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.875rem'
          }}>
            <AlertCircle size={16} /> {error}
          </div>
        )}
        <div className="chat-input-container">
          <textarea 
            className="chat-input" 
            placeholder="Nhập tin nhắn..." 
            rows="1"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              e.target.style.height = 'auto';
              e.target.style.height = Math.min(e.target.scrollHeight, 150) + 'px';
            }}
            onKeyDown={handleKeyDown}
          />
          <button 
            className="chat-send-btn" 
            onClick={handleSend}
            disabled={isLoading || isRetrieving || !input.trim()}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
