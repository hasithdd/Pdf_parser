import { SummarySections } from "../types";

const summaryOrder: Array<keyof SummarySections> = [
  "title",
  "authors",
  "abstract",
  "problemStatement",
  "methodology",
  "keyResults",
  "conclusion",
];

const labels: Record<keyof SummarySections, string> = {
  title: "Title & Authors",
  authors: "Authors",
  abstract: "Abstract",
  problemStatement: "Problem Statement",
  methodology: "Methodology",
  keyResults: "Key Results",
  conclusion: "Conclusion",
};

type Props = {
  summary?: SummarySections | null;
};

const SummaryPanel = ({ summary }: Props) => {
  return (
    <div className="card">
      <div className="card-header">
        <p className="eyebrow">Structured summary</p>
        <h3>Template-driven sections</h3>
      </div>
      {summary ? (
        <div className="summary-grid">
          {summaryOrder.map((key) => {
            const value = summary[key];
            if (!value) return null;
            return (
              <div key={key} className="summary-block">
                <p className="summary-label">{labels[key]}</p>
                <p className="summary-body">{value}</p>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="muted">Upload a PDF to see the auto-generated sections.</p>
      )}
    </div>
  );
};

export default SummaryPanel;
