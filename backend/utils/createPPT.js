const PptxGenJS = require("pptxgenjs");
const fs = require("fs");
const path = require("path");

const THEMES = {
  corporate: {
    bg: "F5F7FA",
    primary: "1F4FD8",
    secondary: "F9AB00",
    text: "2D2D2D",
  },
  dark: {
    bg: "0F172A",
    primary: "38BDF8",
    secondary: "22C55E",
    text: "E5E7EB",
  },
  creative: {
    bg: "FFF7ED",
    primary: "F97316",
    secondary: "8B5CF6",
    text: "1E293B",
  },
};

const createPPT = async (slidesData, filePath, template = "corporate") => {
  const pptx = new PptxGenJS();
  const theme = THEMES[template] || THEMES.corporate;

  pptx.defineLayout({ name: "CUSTOM", width: 13.33, height: 7.5 });
  pptx.layout = "CUSTOM";

  slidesData.forEach((slideData, index) => {
    const slide = pptx.addSlide();

    // ---------------- Background ----------------
    slide.background = { fill: theme.bg };

    // ---------------- Accent Bar ----------------
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 13.33,
      h: 0.5,
      fill: theme.primary,
    });

    // ---------------- Slide Number ----------------
    slide.addText(`${index + 1}`, {
      x: 12.5,
      y: 0.1,
      fontSize: 16,
      color: "FFFFFF",
      bold: true,
    });

    // ---------------- Title ----------------
    slide.addText(slideData.title, {
      x: 0.8,
      y: 1,
      w: 11.5,
      h: 1,
      fontSize: 34,
      bold: true,
      color: theme.text,
      align: "left",
    });

    // ---------------- Underline ----------------
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.8,
      y: 2,
      w: 2,
      h: 0.08,
      fill: theme.secondary,
    });

    // ---------------- Bullet Points ----------------
    const bulletPoints = slideData.points.map(point => ({
      text: point,
      options: {
        fontSize: 20,
        color: theme.text,
        bullet: true,
      },
    }));

    slide.addText(bulletPoints, {
      x: 1,
      y: 2.5,
      w: 10.5,
      h: 4,
      lineSpacing: 32,
    });

    // ---------------- Footer ----------------
    slide.addText("BrainBox", {
      x: 0.8,
      y: 6.9,
      fontSize: 10,
      color: "999999",
    });
  });

  // ---------------- Ensure folder exists ----------------
  fs.mkdirSync(path.dirname(filePath), { recursive: true });

  await pptx.writeFile({ fileName: filePath });
};

module.exports = createPPT;
