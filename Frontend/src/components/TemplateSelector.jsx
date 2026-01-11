import templates from "../data/templates";

function TemplateSelector({ selectedTemplate, setSelectedTemplate }) {
  return (
    <div className="mb-4">
      <label className="form-label fw-medium">
        Select Presentation Template
      </label>

      <div className="row g-3">
        {templates.map((template) => (
          <div className="col-md-4" key={template.id}>
            <div
              className={`card h-100 template-card ${
                selectedTemplate === template.id ? "border-primary" : ""
              }`}
              onClick={() => setSelectedTemplate(template.id)}
              role="button"
            >
              <img
                src={template.preview}
                className="card-img-top"
                alt={template.name}
              />
              <div className="card-body">
                <h6 className="card-title mb-1">
                  {template.name}
                </h6>
                <p className="card-text small text-muted">
                  {template.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TemplateSelector;
