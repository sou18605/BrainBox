import React, { useState, useEffect } from "react"; // ✅ Fixed import
import { generatePPT } from "../services/pptApi";
import Loader from "./Loader";
import TemplateSelector from "./TemplateSelector";

function PPTForm({ selectedTemplate, onPPTGenerated }) {
  const [topic, setTopic] = useState("");
  const [slides, setSlides] = useState(5);
  const [tone, setTone] = useState("formal");
  const [template, setTemplate] = useState(selectedTemplate || "classic");
  const [loading, setLoading] = useState(false);

  // Sync template when selectedTemplate prop changes
  useEffect(() => {
    setTemplate(selectedTemplate);
  }, [selectedTemplate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return alert("Please enter a presentation topic");

    setLoading(true);
    try {
      const res = await generatePPT({ topic, slides, tone, template });

      const blob = new Blob([res.data], { type: "application/vnd.openxmlformats-officedocument.presentationml.presentation" });
      const url = window.URL.createObjectURL(blob);
      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      const fileName = `${topic}_${template}_${timestamp}.pptx`;

      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.click();

      onPPTGenerated && onPPTGenerated(fileName);

      // Reset form
      setTopic("");
      setSlides(5);
      setTone("formal");
    } catch (err) {
      console.error(err);
      alert("Unable to generate presentation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Topic */}
      <div className="mb-3">
        <label className="form-label fw-medium">Presentation Topic</label>
        <input
          type="text"
          className="form-control form-control-sm"
          placeholder="Enter topic name"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          required
        />
      </div>

      {/* Slides */}
      <div className="mb-3">
        <label className="form-label fw-medium">Number of Slides</label>
        <input
          type="number"
          className="form-control form-control-sm"
          min="3"
          max="15"
          value={slides}
          onChange={(e) => setSlides(e.target.value)}
          required
        />
        <div className="form-text">Recommended range: 5–10 slides</div>
      </div>

      {/* Tone */}
      <div className="mb-3">
        <label className="form-label fw-medium">Presentation Tone</label>
        <select
          className="form-select form-select-sm"
          value={tone}
          onChange={(e) => setTone(e.target.value)}
        >
          <option value="formal">Formal</option>
          <option value="educational">Educational</option>
          <option value="casual">Casual</option>
        </select>
      </div>

      {/* Template Selector */}
      <TemplateSelector selectedTemplate={template} setSelectedTemplate={setTemplate} />

      {/* Submit Button */}
      <button type="submit" className="btn btn-primary w-100" disabled={loading}>
        {loading ? "Generating..." : "Generate Presentation"}
      </button>

      {loading && <Loader />}
    </form>
  );
}

export default PPTForm;
