type Props = {
  pdfUrl?: string | null;
};

const PdfPreview = ({ pdfUrl }: Props) => {
  if (!pdfUrl) {
    return (
      <div className="card pdf-card">
        <p className="muted">PDF preview shows up here after upload.</p>
      </div>
    );
  }

  return (
    <div className="card pdf-card">
      <div className="card-header">
        <p className="eyebrow">PDF</p>
        <h3>Uploaded file</h3>
      </div>
      <div className="pdf-frame">
        <embed src={pdfUrl} type="application/pdf" />
      </div>
    </div>
  );
};

export default PdfPreview;
