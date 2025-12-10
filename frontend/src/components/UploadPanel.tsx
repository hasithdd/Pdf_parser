import { useRef, useState } from "react";

type Props = {
  onUpload: (file: File) => Promise<void>;
  disabled?: boolean;
};

const UploadPanel = ({ onUpload, disabled }: Props) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (file.type !== "application/pdf") {
      setError("Please upload a PDF file");
      return;
    }
    setError(null);
    await onUpload(file);
  };

  return (
    <div
      className={`upload-panel ${dragging ? "dragging" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleFiles(e.dataTransfer?.files ?? null);
      }}
    >
      <div className="upload-inner">
        <p className="eyebrow">Upload</p>
        <h2>Research paper PDF</h2>
        <p className="muted">Single PDF; we will generate a template summary and enable Q&A.</p>
        <div className="upload-actions">
          <button
            className="primary"
            onClick={() => inputRef.current?.click()}
            disabled={disabled}
          >
            Choose file
          </button>
          <p className="muted">or drag and drop</p>
        </div>
        {error && <p className="error-text">{error}</p>}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        hidden
        onChange={(e) => handleFiles(e.target.files)}
        disabled={disabled}
      />
    </div>
  );
};

export default UploadPanel;
