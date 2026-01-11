import { useState } from "react";
import PPTForm from "../components/PPTForm";
import FileManagement from "../components/FileManagement";

function Home() {
  const [selectedTemplate, setSelectedTemplate] = useState("corporate");

  // Store generated PPTs for FileManagement
  const [generatedPPTs, setGeneratedPPTs] = useState([]);

  const templates = [
    { name: "corporate", label: "Corporate", description: "Professional blue-yellow theme" },
    { name: "dark", label: "Dark", description: "Modern dark theme with cyan highlights" },
    { name: "minimal", label: "Minimal", description: "Clean white background with simple layout" }
  ];

  // Function to handle new PPT creation
  const handlePPTGenerated = (pptName) => {
    const timestamp = new Date();
    const newPPT = {
      id: timestamp.getTime(),
      name: pptName,
      date: timestamp.toLocaleString()
    };
    setGeneratedPPTs([newPPT, ...generatedPPTs]); // add to top
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="text-white text-center py-5" style={{ background: "linear-gradient(90deg, #4f46e5, #3b82f6)" }}>
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">BrainBox</h1>
          <p className="lead mb-3">
            Create professional presentations instantly. Select a template and generate slides automatically!
          </p>
          <p className="fst-italic mb-4">Fast, interactive, and fully AI-powered</p>
          <a href="#templates" className="btn btn-light btn-lg shadow-sm">Get Started</a>
        </div>
      </section>

      {/* Templates Section */}
      <section id="templates" className="container my-5">
        <h4 className="mb-4 text-center fw-bold">Choose a Template</h4>
        <div className="row justify-content-center">
          {templates.map((tpl) => (
            <div key={tpl.name} className="col-md-4 mb-4">
              <div
                className={`card h-100 shadow-sm border-3 rounded-4 ${selectedTemplate === tpl.name ? "border-primary" : "border-light"}`}
                onClick={() => setSelectedTemplate(tpl.name)}
                style={{ transition: "transform 0.3s, box-shadow 0.3s", cursor: "pointer" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow = "0 0.75rem 1.5rem rgba(0,0,0,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 0.125rem 0.25rem rgba(0,0,0,0.1)";
                }}
              >
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{tpl.label}</h5>
                  <p className="card-text text-muted">{tpl.description}</p>
                  {selectedTemplate === tpl.name && <span className="badge bg-primary">Selected</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Form Section */}
      <section className="container my-5 py-4 bg-light rounded-4 shadow-sm">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <h4 className="mb-4 text-center fw-bold">Generate Your Presentation</h4>
            {/* Pass handlePPTGenerated to PPTForm */}
            <PPTForm selectedTemplate={selectedTemplate} onPPTGenerated={handlePPTGenerated} />
          </div>
        </div>
      </section>

      {/* File Management Section */}
      <FileManagement generatedPPTs={generatedPPTs} />

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-5">
        <p className="mb-0">© {new Date().getFullYear()} AI PPT Generator. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
