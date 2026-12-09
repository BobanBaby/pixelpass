# PixelPass

**PixelPass** is a 100% client-side passport, visa, and ID photo studio that runs entirely in your browser. Photos are processed locally using HTML5 Canvas and on-device MediaPipe AI — **no images are ever uploaded to a server**.

Live site: [https://pixelpass.dpdns.org/](https://pixelpass.dpdns.org/)

## Features

- **100% Local Processing**: Image loading, cropping, color adjustments, background removal, face centering, and export all run on your device.
- **Standard 300 DPI Presets & Custom Sizes**:
  - US Passport / Visa (`2 × 2 in`, `600 × 600 px`)
  - India / UK / Schengen Passport (`35 × 45 mm`, `413 × 531 px`)
  - India PAN Card (`25 × 35 mm`, `295 × 413 px`)
  - Stamp Size (`20 × 25 mm`, `236 × 295 px`)
  - Canada Passport (`50 × 70 mm`, `591 × 827 px`)
  - China / Japan Visa (`33 × 48 mm`, `390 × 567 px`)
  - Square Profile / ID (`800 × 800 px`)
  - Custom dimensions (`mm`, `in`, or `px`)
- **Interactive Adjustments & Live Preview**:
  - Drag to reposition, scroll or two-finger pinch to zoom, fine straighten (`-45°` to `+45°`), `90°` rotate, horizontal flip, brightness/contrast, and toggleable head & eye alignment guides.
- **Local AI Background Removal & Face Centering**:
  - On-device background removal (`@mediapipe/tasks-vision` Selfie Segmentation) with an **Edge Softness** slider (`0–6 px`) and **Canvas Background** swatches (White, Off-White, Light Blue, or custom).
  - One-click **Auto-Center Face** using on-device MediaPipe Face Detection.
- **Camera Capture & Exam Stamp**:
  - Take a photo directly from your webcam or phone camera with a passport oval guide.
  - Optional **Name & Date** footer strip for exam/application forms.
- **Smart Export & Print Sheets**:
  - Live estimated file size readout (`KB`), **300 DPI sharpness check**, and optional **Max File Size Limit** (`Under 50 KB`, `100 KB`, or `200 KB`) for JPEG exports.
  - Download a single photo (`JPEG` or `PNG`) or a tiled **Print Sheet** (`4 × 6 in`, `5 × 7 in`, or `A4`) with optional cut lines.

## Project Structure

```text
├── index.html      # App layout, SEO metadata, structured data, and FAQ
├── styles.css      # Responsive desktop & mobile studio styling
├── app.js          # Canvas editor, local AI integration, and export logic
├── robots.txt      # Search engine crawl rules
├── sitemap.xml     # Sitemap for pixelpass.dpdns.org
├── README.md       # Project documentation
└── CHANGELOG.md    # Release history
```

## Running Locally

No build step or dependencies are required. Open `index.html` directly in a browser, or serve the folder with any static HTTP server:

```bash
python -m http.server 8123
```

Then open `http://localhost:8123`.
