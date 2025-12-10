import { useEffect, useMemo, useState } from "react";
import { apiConfig, fetchSummary, sendChat, uploadPdf } from "./api";
import PdfPreview from "./components/PdfPreview";
import ChatPanel from "./components/ChatPanel";
import SummaryPanel from "./components/SummaryPanel";
import UploadPanel from "./components/UploadPanel";
import { ChatMessage, SummarySections } from "./types";

const App = () => {
  const [paperId, setPaperId] = useState<string | null>(null);
  const [summary, setSummary] = useState<SummarySections | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [pdfUrl]);

  const handleUpload = async (file: File) => {
    setUploading(true);
    setStatus(null);
    try {
      const previewUrl = URL.createObjectURL(file);
      setPdfUrl(previewUrl);
      const res = await uploadPdf(file);
      setPaperId(res.paperId);
      setSummary(res.summary || null);
      setMessages([]);
      if (!res.summary && res.paperId) {
        const fetched = await fetchSummary(res.paperId);
        setSummary(fetched);
      }
      setStatus("Upload complete. You can start asking questions.");
    } catch (err) {
      setStatus((err as Error).message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSend = async (text: string) => {
    if (!paperId) {
      setStatus("Upload a PDF before chatting.");
      return;
    }
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
    };
    setMessages((prev) => [...prev, userMessage]);
    setChatLoading(true);
    setStatus(null);
    try {
      const reply = await sendChat(paperId, text);
      setMessages((prev) => [...prev, reply]);
    } catch (err) {
      setStatus((err as Error).message || "Chat failed");
    } finally {
      setChatLoading(false);
    }
  };

  const splitActive = useMemo(() => !!paperId || !!summary, [paperId, summary]);

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Research Assistant</p>
          <h1>Upload a paper, get a structured summary, then ask questions.</h1>
          <p className="muted">
            Frontend wired for your FastAPI backend. Configure `VITE_API_BASE_URL` for local or container use.
          </p>
        </div>
        <div className="status-pill">
          <span className="dot" />
          <span>{apiConfig.useMock ? "Mock mode" : "Live API"}</span>
          <span className="pill-meta">{apiConfig.baseUrl}</span>
        </div>
      </header>

      <main className={`content ${splitActive ? "split" : ""}`}>
        <section className="left">
          <UploadPanel onUpload={handleUpload} disabled={uploading} />
          <PdfPreview pdfUrl={pdfUrl} />
        </section>

        <section className="right">
          <SummaryPanel summary={summary} />
          <ChatPanel
            messages={messages}
            onSend={handleSend}
            disabled={!paperId}
            loading={chatLoading}
          />
        </section>
      </main>

      {status && <div className="toast">{status}</div>}
    </div>
  );
};

export default App;
