import { mockChat, mockUpload } from "./mock";
import { ChatMessage, SummarySections, UploadResponse } from "./types";

const baseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") || "http://localhost:8000";
const useMock = import.meta.env.VITE_USE_MOCK === "true";

const headers = {
  Accept: "application/json",
};

const mapSummary = (raw: any): SummarySections => ({
  title: raw?.title || raw?.paper_title || "",
  authors: raw?.authors || raw?.paper_authors || "",
  abstract: raw?.abstract || raw?.paper_abstract || raw?.abstract_text || "",
  problemStatement: raw?.problemStatement || raw?.problem_statement || "",
  methodology: raw?.methodology || "",
  keyResults: raw?.keyResults || raw?.key_results || "",
  conclusion: raw?.conclusion || "",
});

export const uploadPdf = async (file: File): Promise<UploadResponse> => {
  if (useMock) {
    return mockUpload();
  }

  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${baseUrl}/upload/pdf`, {
    method: "POST",
    body: formData,
    headers,
  });

  if (!res.ok) {
    throw new Error(`Upload failed (${res.status})`);
  }

  const data = await res.json();
  return {
    paperId: data.paperId?.toString() || data.id?.toString() || "unknown",
    summary: data.summary ? mapSummary(data.summary) : undefined,
    pdfUrl: data.pdfUrl,
  };
};

export const fetchSummary = async (paperId: string): Promise<SummarySections | null> => {
  if (useMock) {
    return mapSummary((await mockUpload()).summary);
  }

  const res = await fetch(`${baseUrl}/summary/${paperId}`, { headers });
  if (!res.ok) {
    return null;
  }
  const data = await res.json();
  return mapSummary(data);
};

export const sendChat = async (paperId: string, prompt: string): Promise<ChatMessage> => {
  if (useMock) {
    return mockChat(prompt);
  }

  const res = await fetch(`${baseUrl}/chat`, {
    method: "POST",
    headers: {
      ...headers,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ paperId, question: prompt, message: prompt }),
  });

  if (!res.ok) {
    throw new Error(`Chat failed (${res.status})`);
  }

  const data = await res.json();
  return {
    id: data.id?.toString() || crypto.randomUUID(),
    role: "assistant",
    content: data.answer || data.response || data.message || "",
  };
};

export const apiConfig = { baseUrl, useMock };
