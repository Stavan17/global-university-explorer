import React, { useRef } from "react";
import html2canvas from "html2canvas";
const UniversityCard = ({ university }) => {
  const cardRef = useRef(null);
  const handleDownload = async () => {
    if (!cardRef.current) return;
    try {
      const canvas = await html2canvas(cardRef.current, {
        useCORS: true,
        backgroundColor: "#020617",
      });
      const dataURL = canvas.toDataURL("image/jpeg", 0.9);
      const link = document.createElement("a");
      const safeName = university.name.replace(/[^a-z0-9]/gi, "_");
      link.download = `${safeName}.jpg`;
      link.href = dataURL;
      link.click();
    } catch (err) {
      console.error("Error generating JPEG:", err);
      alert("Failed to download card. Check console for details.");
    }
  };
  const mainUrl =
    university.webPages && university.webPages.length > 0
      ? university.webPages[0]
      : null;
  return (
    <article className="uni-card" ref={cardRef}>
      <div className="uni-card-header">
        <div className="uni-card-pill">
          {university.country || "Unknown Country"}
        </div>
        {university.stateProvince && (
          <div className="uni-card-pill secondary">
            {university.stateProvince}
          </div>
        )}
      </div>
      <h3 className="uni-card-title">{university.name}</h3>
      <div className="uni-card-body">
        <div className="uni-card-row">
          <span className="uni-label">Alpha-2 Code</span>
          <span className="uni-value">
            {university.alphaTwoCode || "—"}
          </span>
        </div>
        {mainUrl && (
          <div className="uni-card-row">
            <span className="uni-label">Website</span>
            <a
              href={mainUrl}
              target="_blank"
              rel="noreferrer"
              className="uni-link"
            >
              {mainUrl}
            </a>
          </div>
        )}
        {university.domains && university.domains.length > 0 && (
          <div className="uni-card-row">
            <span className="uni-label">Domains</span>
            <div className="uni-tags">
              {university.domains.slice(0, 3).map((d) => (
                <span key={d} className="uni-tag">
                  {d}
                </span>
              ))}
              {university.domains.length > 3 && (
                <span className="uni-tag muted">
                  +{university.domains.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="uni-card-footer">
        <button
          type="button"
          onClick={handleDownload}
          className="ghost-btn"
        >
          ⬇ Download card (JPEG)
        </button>
      </div>
    </article>
  );
};
export default UniversityCard;