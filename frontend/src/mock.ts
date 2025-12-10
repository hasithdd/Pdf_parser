import { ChatMessage, SummarySections, UploadResponse } from "./types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const demoSummary: SummarySections = {
  title: "Sample Research Paper",
  authors: "Doe, J.; Smith, A.",
  abstract:
    "This study explores a lightweight RAG pipeline for scientific PDFs and benchmarks latency against traditional indexing.",
  problemStatement:
    "Existing research assistants struggle with large PDFs and lack consistent summaries for downstream QA workflows.",
  methodology:
    "We parse PDFs, chunk with semantic overlap, embed using an open model, and apply an LLM summarizer with a fixed template.",
  keyResults:
    "Latency reduced by 32%; summary accuracy improved by 11 F1 on a synthetic QA set compared to baseline.",
  conclusion:
    "Template-guided summarization plus modern embeddings produces reliable, chat-ready corpora with modest compute.",
};

export const mockUpload = async (): Promise<UploadResponse> => {
  await delay(600);
  return {
    paperId: crypto.randomUUID(),
    summary: demoSummary,
  };
};

export const mockChat = async (prompt: string): Promise<ChatMessage> => {
  await delay(400);
  return {
    id: crypto.randomUUID(),
    role: "assistant",
    content: `Echoing (mocked) answer for: "${prompt}". The real backend will ground this on your PDF.`,
  };
};
