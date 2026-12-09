# Changelog

All notable changes to **PixelPass** are documented in this file.

## [1.0.0] - 2026-12-09

### Added
- **Core Studio**: 100% local HTML5 Canvas passport & ID photo resizer with drag-and-drop file loading, sample portrait generator, 300 DPI presets, custom size inputs (`mm`, `in`, `px`), pan/zoom/rotate/flip, brightness/contrast, background color swatches, head & eye alignment guides, and `4 × 6 in` / `5 × 7 in` / `A4` printable sheet export.
- **Local AI Features**: In-browser background removal (`ImageSegmenter` with Edge Softness slider and Restore option) and one-click **Auto-Center Face** (`FaceDetector`).
- **Camera, Stamp, Compare & Export Controls**: Webcam/phone camera capture modal with front/back camera switch and native phone camera fallback, optional **Name & Date** footer strip, **Hold to Compare Original** button, 300 DPI sharpness indicator, live estimated file size (`KB`), Signature (`45 × 20 mm`) and UAE/Saudi Visa (`40 × 60 mm`) presets, and automatic JPEG **Max File Size Limit** (`20 KB`, `50 KB`, `100 KB`, `200 KB`).
- **PWA & Offline Support**: Added `manifest.json`, `icon-192.png`, `icon-512.png`, and `sw.js` service worker for home-screen installation and offline use.
- **Mobile & iOS Support**: Reordered stage above controls on small screens, touch-friendly sizing, two-finger pinch-to-zoom, and iOS-compatible downloads using `Blob` URLs + native Share Sheet (`navigator.share`).
- **SEO & Branding**: Branded as **PixelPass** (`https://pixelpass.dpdns.org/`) with meta tags, Open Graph/Twitter cards (`og-image.png`), `WebApplication` & `FAQPage` JSON-LD schemas, 3-step resize guide, FAQ section, `robots.txt`, `sitemap.xml`, and 4 dedicated SEO landing pages (`us-passport-photo.html`, `35x45mm-passport-photo.html`, `pan-card-photo-resizer.html`, `compress-photo-50kb.html`).
