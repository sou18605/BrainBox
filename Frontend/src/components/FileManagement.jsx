import React, { useState } from "react";

function FileManagement({ generatedPPTs }) {
  const [fileName, setFileName] = useState("");

  // Simulate download for different formats
  const downloadFile = (ppt, format) => {
    // In real implementation, call your backend API with format
    alert(`Downloading ${ppt.name}.${format}`);
    // Example for creating a dummy download:
    const blob = new Blob([`Dummy ${format} content for ${ppt.name}`], {
      type:
        format === "pdf"
          ? "application/pdf"
          : format === "docx"
          ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          : "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${ppt.name}.${format}`;
    a.click();
  };

  // Simulate cloud save
  const saveToCloud = (ppt) => {
    alert(`Saved "${ppt.name}" to cloud storage!`);
  };

  return (
    <div className="container my-5">
      <h4 className="mb-4 text-center fw-bold">File Management</h4>

      {generatedPPTs.length === 0 ? (
        <p className="text-center text-muted">No presentations generated yet.</p>
      ) : (
        <ul className="list-group">
          {generatedPPTs.map((ppt) => (
            <li
              key={ppt.id}
              className="list-group-item d-flex justify-content-between align-items-center flex-wrap"
            >
              <div>
                <strong>{ppt.name}</strong>
                <br />
                <small className="text-muted">{ppt.date}</small>
              </div>
              <div className="d-flex gap-2 flex-wrap mt-2 mt-md-0">
                <button
                  className="btn btn-sm btn-outline-success"
                  onClick={() => downloadFile(ppt, "pptx")}
                >
                  Download PPT
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => downloadFile(ppt, "pdf")}
                >
                  Download PDF
                </button>
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => downloadFile(ppt, "docx")}
                >
                  Download Word
                </button>
                <button
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => saveToCloud(ppt)}
                >
                  Save to Cloud
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FileManagement;
