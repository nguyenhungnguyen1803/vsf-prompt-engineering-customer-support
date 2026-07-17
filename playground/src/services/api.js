export async function callOpenAI(apiKey, systemPrompt, messages) {
  const url = 'https://api.openai.com/v1/chat/completions';
  
  const payload = {
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      ...messages
    ],
    temperature: 0.7,
    max_tokens: 1000
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || 'Lỗi kết nối tới API Chat');
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

export async function getEmbedding(apiKey, text) {
  const url = 'https://api.openai.com/v1/embeddings';
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      input: text,
      model: 'text-embedding-3-small'
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || 'Lỗi kết nối tới API Embeddings');
  }

  const data = await response.json();
  return data.data[0].embedding;
}

export function cosineSimilarity(vecA, vecB) {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function chunkTextWithOverlap(text, chunkSize = 1500, overlap = 300) {
  if (!text) return [];
  const chunks = [];
  let i = 0;
  while (i < text.length) {
    // Try to cut at word boundaries if possible to avoid breaking words
    let end = i + chunkSize;
    if (end < text.length) {
      // Find the last space within the chunk to avoid cutting words in half
      const lastSpaceIndex = text.lastIndexOf(' ', end);
      if (lastSpaceIndex > i + overlap) { // ensure we don't make the chunk too small
        end = lastSpaceIndex;
      }
    }
    
    let chunk = text.slice(i, end).trim();
    if (chunk) {
      chunks.push(chunk);
    }
    
    if (end >= text.length) {
      break;
    }
    i = end - overlap;
    
    // Safety check to avoid infinite loops
    if (i < 0 || i >= end) {
      i = end;
    }
  }
  return chunks;
}

export async function retrieveRelevantContext(apiKey, query, ragContextText) {
  if (!ragContextText.trim()) return '';

  // Sử dụng thuật toán cắt chunk theo ký tự có overlap (tương đương 300-500 tokens)
  const chunks = chunkTextWithOverlap(ragContextText, 1500, 300);
  if (chunks.length === 0) return '';

  // Luôn trả về trực tiếp nếu chỉ có 1 đoạn văn bản (chế độ test prompt)
  if (chunks.length === 1) return chunks[0];

  // Lấy embedding cho câu hỏi
  const queryEmbedding = await getEmbedding(apiKey, query);

  // Lấy embedding cho các chunk
  const chunkEmbeddings = await Promise.all(
    chunks.map(chunk => getEmbedding(apiKey, chunk))
  );

  // Tính điểm Cosine Similarity
  const similarities = chunks.map((chunk, idx) => ({
    chunk,
    score: cosineSimilarity(queryEmbedding, chunkEmbeddings[idx])
  }));

  // Sắp xếp giảm dần
  similarities.sort((a, b) => b.score - a.score);

  // Lấy Top-K = 5 và Threshold = 0.2 (ngưỡng hợp lý cho semantic search tiếng Việt với text-embedding-3-small)
  const topK = similarities.filter(item => item.score > 0.2).slice(0, 5);

  if (topK.length === 0) return '';
  return topK.map(item => item.chunk).join('\n\n---\n\n');
}
