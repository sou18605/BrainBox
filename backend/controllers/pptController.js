const axios = require("axios");
const createPPT = require("../utils/createPPT");
const path = require("path");

exports.generatePPT = async (req, res) => {
  try {
    const { topic, slides, tone, template } = req.body;

    // ---------------- Validation ----------------
    if (!topic || !slides || !tone) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Default template if none selected
    const selectedTemplate = template || "corporate";

    // ---------------- Generate PPT Content via AI ----------------
    const response = await axios.post(
      "https://api.tokenfactory.nebius.com/v1/chat/completions",
      {
        model: "meta-llama/Meta-Llama-3.1-8B-Instruct-fast",
        messages: [
          {
            role: "system",
            content: "Generate PPT content strictly in JSON."
          },
          {
            role: "user",
            content: `
Create PPT content.
Topic: ${topic}
Slides: ${slides}
Tone: ${tone}

Return ONLY valid JSON:
[
  { "title": "Slide Title", "points": ["Point 1", "Point 2"] }
]
`
          }
        ],
        temperature: 0.7
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.NEBIUS_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    // ---------------- Parse AI Response ----------------
    let text = response.data.choices[0].message.content;
    text = text.replace(/```json|```/g, "").trim();

    let slidesData;
    try {
      slidesData = JSON.parse(text);
    } catch {
      return res.status(500).json({ message: "Invalid JSON returned by AI" });
    }

    // ---------------- Generate PPT ----------------
    const fileName = `ppt-${Date.now()}.pptx`;
    const filePath = path.join(__dirname, "../ppt-files", fileName);

    // Pass template to createPPT
    await createPPT(slidesData, filePath, selectedTemplate);

    // ---------------- Send PPT to User ----------------
    res.download(filePath);

  } catch (error) {
    console.error("STATUS:", error.response?.status);
    console.error("DATA:", error.response?.data);
    console.error("ERROR:", error.message);

    res.status(500).json({ message: "PPT generation failed" });
  }
};
