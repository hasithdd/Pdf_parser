export type SummarySections = {
  title?: string;
  authors?: string;
  abstract?: string;
  problemStatement?: string;
  methodology?: string;
  keyResults?: string;
  conclusion?: string;
};

export type UploadResponse = {
  paperId: string;
  summary?: SummarySections;
  pdfUrl?: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
};
