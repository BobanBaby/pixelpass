(() => {
  const DPI = 300;
  const MM_PER_INCH = 25.4;

  const PRESETS = [
    {
      id: "us-passport",
      name: "US Passport / Visa (2 × 2 in)",
      w: 2,
      h: 2,
      unit: "in",
      note: "51 × 51 mm • 600 × 600 px @ 300 DPI"
    },
    {
      id: "in-eu-passport",
      name: "India / UK / Schengen Passport (35 × 45 mm)",
      w: 35,
      h: 45,
      unit: "mm",
      note: "35 × 45 mm • 413 × 531 px @ 300 DPI"
    },
    {
      id: "in-pan",
      name: "India PAN Card (25 × 35 mm)",
      w: 25,
      h: 35,
      unit: "mm",
      note: "25 × 35 mm • 295 × 413 px @ 300 DPI"
    },
    {
      id: "in-signature",
      name: "Signature Strip (45 × 20 mm / PAN & Exam)",
      w: 45,
      h: 20,
      unit: "mm",
      note: "45 × 20 mm • 531 × 236 px @ 300 DPI"
    },
    {
      id: "ae-visa",
      name: "UAE / Saudi Visa (40 × 60 mm)",
      w: 40,
      h: 60,
      unit: "mm",
      note: "40 × 60 mm • 472 × 709 px @ 300 DPI"
    },
    {
      id: "in-stamp",
      name: "Stamp Size (20 × 25 mm)",
      w: 20,
      h: 25,
      unit: "mm",
      note: "20 × 25 mm • 236 × 295 px @ 300 DPI"
    },
    {
      id: "ca-passport",
      name: "Canada Passport (50 × 70 mm)",
      w: 50,
      h: 70,
      unit: "mm",
      note: "50 × 70 mm • 591 × 827 px @ 300 DPI"
    },
    {
      id: "cn-visa",
      name: "China / Japan Visa (33 × 48 mm)",
      w: 33,
      h: 48,
      unit: "mm",
      note: "33 × 48 mm • 390 × 567 px @ 300 DPI"
    },
    {
      id: "square-avatar",
      name: "Square Profile / ID (800 × 800 px)",
      w: 800,
      h: 800,
      unit: "px",
      note: "1:1 Square • 800 × 800 px"
    },
    {
      id: "custom",
      name: "Custom Size...",
      w: 35,
      h: 45,
      unit: "mm",
      note: "Enter your own dimensions"
    }
  ];

  const SHEETS = {
    "4x6": { label: "4 × 6 in", wIn: 6, hIn: 4 },
    "5x7": { label: "5 × 7 in", wIn: 7, hIn: 5 },
    "a4": { label: "A4", wIn: 210 / MM_PER_INCH, hIn: 297 / MM_PER_INCH }
  };

  // DOM Elements
  const dropZone = document.getElementById("dropZone");
  const fileInput = document.getElementById("fileInput");
  const cameraBtn = document.getElementById("cameraBtn");
  const sampleBtn = document.getElementById("sampleBtn");
  const resetAllBtn = document.getElementById("resetAllBtn");

  const presetSelect = document.getElementById("presetSelect");
  const customSizeBox = document.getElementById("customSizeBox");
  const customW = document.getElementById("customW");
  const customH = document.getElementById("customH");
  const customUnit = document.getElementById("customUnit");
  const specBadge = document.getElementById("specBadge");

  const zoomRange = document.getElementById("zoomRange");
  const zoomVal = document.getElementById("zoomVal");
  const rotateRange = document.getElementById("rotateRange");
  const rotateVal = document.getElementById("rotateVal");
  const rotLeftBtn = document.getElementById("rotLeftBtn");
  const rotRightBtn = document.getElementById("rotRightBtn");
  const flipHBtn = document.getElementById("flipHBtn");
  const centerBtn = document.getElementById("centerBtn");
  const autoFaceBtn = document.getElementById("autoFaceBtn");
  const brightnessRange = document.getElementById("brightnessRange");
  const brightnessVal = document.getElementById("brightnessVal");
  const contrastRange = document.getElementById("contrastRange");
  const contrastVal = document.getElementById("contrastVal");
  const bgColorInput = document.getElementById("bgColor");
  const swatches = document.querySelectorAll(".swatch");
  const guidesToggle = document.getElementById("guidesToggle");
  const removeBgBtn = document.getElementById("removeBgBtn");
  const restoreBgBtn = document.getElementById("restoreBgBtn");
  const bgStatus = document.getElementById("bgStatus");
  const featherRow = document.getElementById("featherRow");
  const featherRange = document.getElementById("featherRange");
  const featherVal = document.getElementById("featherVal");
  const stampToggle = document.getElementById("stampToggle");
  const stampBox = document.getElementById("stampBox");
  const stampName = document.getElementById("stampName");
  const stampDate = document.getElementById("stampDate");

  const tabCrop = document.getElementById("tabCrop");
  const tabSheet = document.getElementById("tabSheet");
  const stageHint = document.getElementById("stageHint");
  const cropStageWrap = document.getElementById("cropStageWrap");
  const sheetStageWrap = document.getElementById("sheetStageWrap");
  const emptyState = document.getElementById("emptyState");

  const editorCanvas = document.getElementById("editorCanvas");
  const editorCtx = editorCanvas.getContext("2d");
  const previewCanvas = document.getElementById("previewCanvas");
  const previewCtx = previewCanvas.getContext("2d");
  const sheetCanvas = document.getElementById("sheetCanvas");
  const sheetCtx = sheetCanvas.getContext("2d");
  const previewMeta = document.getElementById("previewMeta");
  const qualityBadge = document.getElementById("qualityBadge");
  const compareBtn = document.getElementById("compareBtn");

  const formatSelect = document.getElementById("formatSelect");
  const qualityRow = document.getElementById("qualityRow");
  const qualityRange = document.getElementById("qualityRange");
  const qualityVal = document.getElementById("qualityVal");
  const targetSizeRow = document.getElementById("targetSizeRow");
  const maxKbSelect = document.getElementById("maxKbSelect");
  const sizeEstimate = document.getElementById("sizeEstimate");

  const cameraModal = document.getElementById("cameraModal");
  const cameraVideo = document.getElementById("cameraVideo");
  const cameraError = document.getElementById("cameraError");
  const closeCameraBtn = document.getElementById("closeCameraBtn");
  const cancelCameraBtn = document.getElementById("cancelCameraBtn");
  const captureBtn = document.getElementById("captureBtn");
  const switchCameraBtn = document.getElementById("switchCameraBtn");
  const nativeCameraBtn = document.getElementById("nativeCameraBtn");
  const nativeCameraInput = document.getElementById("nativeCameraInput");
  const downloadSingleBtn = document.getElementById("downloadSingleBtn");
  const sheetSelect = document.getElementById("sheetSelect");
  const cutLinesToggle = document.getElementById("cutLinesToggle");
  const downloadSheetBtn = document.getElementById("downloadSheetBtn");

  // Application State
  const defaultPreset = document.body.dataset.defaultPreset || "in-eu-passport";
  const defaultMaxKb = document.body.dataset.defaultMaxkb || "0";

  const state = {
    img: null,
    originalImg: null,
    cutoutCanvas: null,
    maskFloat: null,
    maskW: 0,
    maskH: 0,
    bgRemoved: false,
    bgFeather: 2,
    segmenter: null,
    faceDetector: null,
    stampEnabled: false,
    stampName: "",
    stampDate: "",
    cameraStream: null,
    cameraFacing: "user",
    comparingOriginal: false,
    fileName: "photo",
    presetId: defaultPreset,
    zoom: 1,
    baseScale: 1,
    offsetX: 0, // relative to crop center in output-px-space or stage-space
    offsetY: 0,
    fineRotate: 0, // degrees -45..45
    stepRotate: 0, // multiples of 90
    flipH: false,
    brightness: 100,
    contrast: 100,
    bgColor: "#ffffff",
    showGuides: true,
    activeTab: "crop",
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragOriginX: 0,
    dragOriginY: 0,
    pointers: new Map(),
    pinchStartDist: 0,
    pinchStartZoom: 1
  };

  function toPixels(val, unit) {
    const n = Math.max(1, Number(val) || 1);
    if (unit === "px") return Math.round(n);
    if (unit === "in") return Math.round(n * DPI);
    return Math.round((n / MM_PER_INCH) * DPI);
  }

  function toInches(val, unit) {
    const n = Math.max(0.1, Number(val) || 1);
    if (unit === "in") return n;
    if (unit === "mm") return n / MM_PER_INCH;
    return n / DPI;
  }

  function getTargetSpec() {
    const preset = PRESETS.find((p) => p.id === state.presetId) || PRESETS[0];
    if (preset.id === "custom") {
      const w = Math.max(1, Number(customW.value) || 35);
      const h = Math.max(1, Number(customH.value) || 45);
      const unit = customUnit.value;
      const pxW = Math.min(4000, Math.max(32, toPixels(w, unit)));
      const pxH = Math.min(4000, Math.max(32, toPixels(h, unit)));
      return {
        id: "custom",
        name: `Custom (${w} × ${h} ${unit})`,
        pxW,
        pxH,
        inW: toInches(w, unit),
        inH: toInches(h, unit),
        note: `${w} × ${h} ${unit} • ${pxW} × ${pxH} px`
      };
    }
    const pxW = toPixels(preset.w, preset.unit);
    const pxH = toPixels(preset.h, preset.unit);
    return {
      ...preset,
      pxW,
      pxH,
      inW: toInches(preset.w, preset.unit),
      inH: toInches(preset.h, preset.unit)
    };
  }

  function initPresets() {
    PRESETS.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.name;
      if (p.id === state.presetId) opt.selected = true;
      presetSelect.appendChild(opt);
    });
    updateSpecBadge();
  }

  function updateSpecBadge() {
    const spec = getTargetSpec();
    specBadge.textContent = spec.note;
  }

  function setControlsEnabled(enabled) {
    [
      resetAllBtn,
      zoomRange,
      rotateRange,
      rotLeftBtn,
      rotRightBtn,
      flipHBtn,
      centerBtn,
      autoFaceBtn,
      brightnessRange,
      contrastRange,
      removeBgBtn,
      compareBtn,
      downloadSingleBtn,
      downloadSheetBtn
    ].forEach((el) => {
      el.disabled = !enabled;
    });
    emptyState.classList.toggle("hidden", enabled);
    if (!enabled) {
      qualityBadge.classList.add("hidden");
      sizeEstimate.textContent = "";
    }
  }

  function resetAdjustments() {
    state.zoom = 1;
    state.offsetX = 0;
    state.offsetY = 0;
    state.fineRotate = 0;
    state.stepRotate = 0;
    state.flipH = false;
    state.brightness = 100;
    state.contrast = 100;
    syncSliders();
    fitImageToCrop();
    renderAll();
  }

  function syncSliders() {
    zoomRange.value = state.zoom;
    zoomVal.textContent = `${Math.round(state.zoom * 100)}%`;
    rotateRange.value = state.fineRotate;
    rotateVal.textContent = `${state.fineRotate}°`;
    brightnessRange.value = state.brightness;
    brightnessVal.textContent = `${state.brightness}%`;
    contrastRange.value = state.contrast;
    contrastVal.textContent = `${state.contrast}%`;
  }

  function getImgDims(src) {
    if (!src) return { w: 0, h: 0 };
    return {
      w: src.naturalWidth || src.width,
      h: src.naturalHeight || src.height
    };
  }

  function fitImageToCrop() {
    if (!state.img) return;
    const spec = getTargetSpec();
    const dims = getImgDims(state.img);
    const rotated90 = Math.abs(state.stepRotate % 180) === 90;
    const imgW = rotated90 ? dims.h : dims.w;
    const imgH = rotated90 ? dims.w : dims.h;
    // Scale so image covers the target crop box by default
    state.baseScale = Math.max(spec.pxW / imgW, spec.pxH / imgH);
    state.zoom = 1;
    state.offsetX = 0;
    state.offsetY = 0;
    syncSliders();
  }

  // Render the exact cropped output at target pixel dimensions onto any 2D context
  function renderCroppedToContext(ctx, outW, outH) {
    const spec = getTargetSpec();
    const ratio = outW / spec.pxW;

    ctx.save();
    ctx.fillStyle = state.bgColor;
    ctx.fillRect(0, 0, outW, outH);

    const activeImg = state.comparingOriginal && state.originalImg ? state.originalImg : state.img;
    if (activeImg) {
      ctx.filter = state.comparingOriginal
        ? "none"
        : `brightness(${state.brightness}%) contrast(${state.contrast}%)`;
      ctx.translate(outW / 2 + state.offsetX * ratio, outH / 2 + state.offsetY * ratio);
      const totalRad = ((state.stepRotate + state.fineRotate) * Math.PI) / 180;
      ctx.rotate(totalRad);
      const scale = state.baseScale * state.zoom * ratio;
      ctx.scale(state.flipH ? -scale : scale, scale);
      const dims = getImgDims(activeImg);
      ctx.drawImage(activeImg, -dims.w / 2, -dims.h / 2);
    }
    ctx.restore();

    // Optional Name & Date strip at bottom
    if (state.stampEnabled && (state.stampName.trim() || state.stampDate.trim())) {
      ctx.save();
      const stripH = Math.max(16, Math.round(outH * 0.14));
      const stripY = outH - stripH;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, stripY, outW, stripH);
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = Math.max(1, outW * 0.002);
      ctx.beginPath();
      ctx.moveTo(0, stripY);
      ctx.lineTo(outW, stripY);
      ctx.stroke();

      ctx.fillStyle = "#0f172a";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const hasBoth = Boolean(state.stampName.trim() && state.stampDate.trim());
      const fontSize = Math.max(8, Math.round(stripH * (hasBoth ? 0.34 : 0.45)));
      ctx.font = `700 ${fontSize}px system-ui, -apple-system, sans-serif`;

      if (hasBoth) {
        ctx.fillText(state.stampName.trim().toUpperCase(), outW / 2, stripY + stripH * 0.33, outW * 0.92);
        ctx.font = `600 ${Math.round(fontSize * 0.9)}px system-ui, -apple-system, sans-serif`;
        ctx.fillText(state.stampDate.trim(), outW / 2, stripY + stripH * 0.72, outW * 0.92);
      } else {
        const singleText = state.stampName.trim().toUpperCase() || state.stampDate.trim();
        ctx.fillText(singleText, outW / 2, stripY + stripH * 0.52, outW * 0.92);
      }
      ctx.restore();
    }
  }

  // Get crop rectangle inside the 600x600 editor canvas
  function getEditorCropRect() {
    const cw = editorCanvas.width;
    const ch = editorCanvas.height;
    const spec = getTargetSpec();
    const maxBoxW = cw * 0.72;
    const maxBoxH = ch * 0.78;
    const aspect = spec.pxW / spec.pxH;

    let boxW = maxBoxW;
    let boxH = boxW / aspect;
    if (boxH > maxBoxH) {
      boxH = maxBoxH;
      boxW = boxH * aspect;
    }
    return {
      x: (cw - boxW) / 2,
      y: (ch - boxH) / 2,
      w: boxW,
      h: boxH,
      scaleToSpec: spec.pxW / boxW
    };
  }

  function renderEditor() {
    const cw = editorCanvas.width;
    const ch = editorCanvas.height;
    editorCtx.clearRect(0, 0, cw, ch);

    const rect = getEditorCropRect();
    const spec = getTargetSpec();
    const viewScale = rect.w / spec.pxW;

    // Draw full image dimmed in background for context
    if (state.img) {
      editorCtx.save();
      editorCtx.globalAlpha = 0.28;
      editorCtx.filter = `brightness(${state.brightness}%) contrast(${state.contrast}%)`;
      editorCtx.translate(
        rect.x + rect.w / 2 + state.offsetX * viewScale,
        rect.y + rect.h / 2 + state.offsetY * viewScale
      );
      const totalRad = ((state.stepRotate + state.fineRotate) * Math.PI) / 180;
      editorCtx.rotate(totalRad);
      const s = state.baseScale * state.zoom * viewScale;
      editorCtx.scale(state.flipH ? -s : s, s);
      const dims = getImgDims(state.img);
      editorCtx.drawImage(state.img, -dims.w / 2, -dims.h / 2);
      editorCtx.restore();
    }

    // Clip to crop box and draw bright cropped region
    editorCtx.save();
    editorCtx.beginPath();
    editorCtx.rect(rect.x, rect.y, rect.w, rect.h);
    editorCtx.clip();

    editorCtx.translate(rect.x, rect.y);
    renderCroppedToContext(editorCtx, rect.w, rect.h);
    editorCtx.restore();

    // Crop border
    editorCtx.save();
    editorCtx.strokeStyle = "#38bdf8";
    editorCtx.lineWidth = 2;
    editorCtx.strokeRect(rect.x, rect.y, rect.w, rect.h);

    // Optional alignment guides (head oval + eye line + crown/chin)
    if (state.showGuides) {
      editorCtx.strokeStyle = "rgba(56, 189, 248, 0.72)";
      editorCtx.setLineDash([5, 5]);
      editorCtx.lineWidth = 1.25;

      // Center vertical line
      editorCtx.beginPath();
      editorCtx.moveTo(rect.x + rect.w / 2, rect.y);
      editorCtx.lineTo(rect.x + rect.w / 2, rect.y + rect.h);
      editorCtx.stroke();

      // Eye-level horizontal line (~42% from top)
      const eyeY = rect.y + rect.h * 0.42;
      editorCtx.beginPath();
      editorCtx.moveTo(rect.x, eyeY);
      editorCtx.lineTo(rect.x + rect.w, eyeY);
      editorCtx.stroke();

      // Head oval guide
      editorCtx.beginPath();
      editorCtx.ellipse(
        rect.x + rect.w / 2,
        rect.y + rect.h * 0.46,
        rect.w * 0.27,
        rect.h * 0.31,
        0,
        0,
        Math.PI * 2
      );
      editorCtx.stroke();
    }
    editorCtx.restore();
  }

  function renderPreview() {
    const spec = getTargetSpec();
    const maxW = 240;
    const maxH = 240;
    const aspect = spec.pxW / spec.pxH;
    let pw = maxW;
    let ph = pw / aspect;
    if (ph > maxH) {
      ph = maxH;
      pw = ph * aspect;
    }
    previewCanvas.width = Math.round(pw);
    previewCanvas.height = Math.round(ph);
    renderCroppedToContext(previewCtx, previewCanvas.width, previewCanvas.height);

    if (state.img) {
      previewMeta.textContent = `${spec.pxW} × ${spec.pxH} px • ${spec.inW.toFixed(2)} × ${spec.inH.toFixed(2)} in`;
      updateQualityBadge(spec);
      updateSizeEstimate(spec);
    } else {
      previewMeta.textContent = "No photo loaded";
      qualityBadge.classList.add("hidden");
      sizeEstimate.textContent = "";
    }
  }

  function updateQualityBadge(spec) {
    const effectiveScale = state.baseScale * state.zoom;
    const srcWUsed = spec.pxW / effectiveScale;
    const srcHUsed = spec.pxH / effectiveScale;
    const ratio = Math.min(srcWUsed / spec.pxW, srcHUsed / spec.pxH);

    qualityBadge.classList.remove("hidden", "ok", "warn");
    if (ratio < 0.7) {
      qualityBadge.textContent = "⚠ Low resolution for 300 DPI print";
      qualityBadge.classList.add("warn");
    } else {
      qualityBadge.textContent = "✓ Sharpness OK for 300 DPI";
      qualityBadge.classList.add("ok");
    }
  }

  function getEncodedDataUrl(canvas, mime) {
    const maxKb = Number(maxKbSelect.value) || 0;
    if (mime !== "image/jpeg" || maxKb <= 0) {
      return canvas.toDataURL(mime, Number(qualityRange.value) / 100);
    }
    // Binary search highest JPEG quality that fits under maxKb
    let low = 0.1;
    let high = 0.98;
    let bestUrl = canvas.toDataURL("image/jpeg", low);
    for (let i = 0; i < 8; i++) {
      const mid = (low + high) / 2;
      const url = canvas.toDataURL("image/jpeg", mid);
      const bytes = Math.round(((url.length - "data:image/jpeg;base64,".length) * 3) / 4);
      if (bytes / 1024 <= maxKb) {
        bestUrl = url;
        low = mid;
      } else {
        high = mid;
      }
    }
    return bestUrl;
  }

  let sizeEstimateTimer = null;
  function updateSizeEstimate(spec) {
    clearTimeout(sizeEstimateTimer);
    sizeEstimateTimer = setTimeout(() => {
      if (!state.img) return;
      const out = document.createElement("canvas");
      out.width = spec.pxW;
      out.height = spec.pxH;
      renderCroppedToContext(out.getContext("2d"), out.width, out.height);
      const mime = formatSelect.value;
      const url = getEncodedDataUrl(out, mime);
      const prefixLen = url.indexOf(",") + 1;
      const bytes = Math.round(((url.length - prefixLen) * 3) / 4);
      const kb = (bytes / 1024).toFixed(1);
      sizeEstimate.textContent = `Estimated file size: ~${kb} KB`;
    }, 120);
  }

  function buildSheetCanvas(targetCanvas, maxDisplayDim) {
    const spec = getTargetSpec();
    const sheet = SHEETS[sheetSelect.value] || SHEETS["4x6"];
    const fullW = Math.round(sheet.wIn * DPI);
    const fullH = Math.round(sheet.hIn * DPI);

    // Choose orientation (portrait or landscape) that fits more photos
    const margin = Math.round(0.15 * DPI); // 0.15 in margin
    const gap = Math.round(0.1 * DPI); // 0.10 in gap

    function calcGrid(sw, sh) {
      const cols = Math.max(0, Math.floor((sw - margin * 2 + gap) / (spec.pxW + gap)));
      const rows = Math.max(0, Math.floor((sh - margin * 2 + gap) / (spec.pxH + gap)));
      return { cols, rows, count: cols * rows, sw, sh };
    }

    const optA = calcGrid(fullW, fullH);
    const optB = calcGrid(fullH, fullW);
    const best = optB.count > optA.count ? optB : optA;

    const scale = maxDisplayDim ? Math.min(1, maxDisplayDim / Math.max(best.sw, best.sh)) : 1;
    targetCanvas.width = Math.round(best.sw * scale);
    targetCanvas.height = Math.round(best.sh * scale);

    const ctx = targetCanvas.getContext("2d");
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, targetCanvas.width, targetCanvas.height);

    const photoW = spec.pxW * scale;
    const photoH = spec.pxH * scale;
    const gapS = gap * scale;

    const gridW = best.cols * photoW + Math.max(0, best.cols - 1) * gapS;
    const gridH = best.rows * photoH + Math.max(0, best.rows - 1) * gapS;
    const startX = (targetCanvas.width - gridW) / 2;
    const startY = (targetCanvas.height - gridH) / 2;

    // Render one high-res tile then stamp it
    const tile = document.createElement("canvas");
    tile.width = Math.max(1, Math.round(photoW));
    tile.height = Math.max(1, Math.round(photoH));
    renderCroppedToContext(tile.getContext("2d"), tile.width, tile.height);

    for (let r = 0; r < best.rows; r++) {
      for (let c = 0; c < best.cols; c++) {
        const x = startX + c * (photoW + gapS);
        const y = startY + r * (photoH + gapS);
        ctx.drawImage(tile, x, y, photoW, photoH);

        if (cutLinesToggle.checked) {
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = Math.max(1, scale * 1.5);
          ctx.strokeRect(x, y, photoW, photoH);
        }
      }
    }

    ctx.restore();
    return best.count;
  }

  function renderAll() {
    renderEditor();
    renderPreview();
    if (state.activeTab === "sheet") {
      buildSheetCanvas(sheetCanvas, 840);
    }
  }

  function clearBgRemovalState() {
    state.bgRemoved = false;
    state.maskFloat = null;
    state.cutoutCanvas = null;
    if (state.originalImg) state.img = state.originalImg;
    restoreBgBtn.classList.add("hidden");
    featherRow.classList.add("hidden");
    removeBgBtn.textContent = "✨ Remove Background";
    bgStatus.textContent = "Runs locally in browser — photo is never uploaded";
    bgStatus.className = "bg-status";
  }

  function applyCutoutFromMask() {
    if (!state.originalImg || !state.maskFloat) return;
    const w = state.maskW;
    const h = state.maskH;

    // 1. Build raw alpha mask canvas
    const rawMask = document.createElement("canvas");
    rawMask.width = w;
    rawMask.height = h;
    const rCtx = rawMask.getContext("2d");
    const imgData = rCtx.createImageData(w, h);
    const data = imgData.data;

    for (let i = 0; i < state.maskFloat.length; i++) {
      // Soft threshold around 0.5 for cleaner hair/edge transition
      const v = state.maskFloat[i];
      const alpha = Math.max(0, Math.min(255, Math.round(((v - 0.35) / 0.3) * 255)));
      const idx = i * 4;
      data[idx] = 255;
      data[idx + 1] = 255;
      data[idx + 2] = 255;
      data[idx + 3] = alpha;
    }
    rCtx.putImageData(imgData, 0, 0);

    // 2. Apply optional edge feathering & composite original image
    const cutout = document.createElement("canvas");
    cutout.width = w;
    cutout.height = h;
    const cCtx = cutout.getContext("2d");

    if (state.bgFeather > 0) {
      cCtx.filter = `blur(${state.bgFeather}px)`;
    }
    cCtx.drawImage(rawMask, 0, 0);
    cCtx.filter = "none";
    cCtx.globalCompositeOperation = "source-in";
    cCtx.drawImage(state.originalImg, 0, 0, w, h);

    state.cutoutCanvas = cutout;
    state.img = cutout;
    state.bgRemoved = true;
    renderAll();
  }

  async function ensureSegmenter() {
    if (state.segmenter) return state.segmenter;
    const vision = await import(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs"
    );
    const fileset = await vision.FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm"
    );
    state.segmenter = await vision.ImageSegmenter.createFromOptions(fileset, {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite",
        delegate: "GPU"
      },
      runningMode: "IMAGE",
      outputCategoryMask: false,
      outputConfidenceMasks: true
    });
    return state.segmenter;
  }

  async function removeBackgroundLocal() {
    if (!state.originalImg) return;
    removeBgBtn.disabled = true;
    removeBgBtn.textContent = "Processing locally...";
    bgStatus.textContent = "Loading local AI model (first run only)...";
    bgStatus.className = "bg-status";

    try {
      const segmenter = await ensureSegmenter();
      bgStatus.textContent = "Removing background on your device...";

      const result = segmenter.segment(state.originalImg);
      const masks = result.confidenceMasks;
      if (!masks || masks.length === 0) {
        throw new Error("No segmentation mask returned");
      }
      const fgMask = masks.length > 1 ? masks[1] : masks[0];
      const rawArr = fgMask.getAsFloat32Array();
      let maxVal = 0;
      for (let i = 0; i < rawArr.length; i++) {
        if (rawArr[i] > maxVal) maxVal = rawArr[i];
      }
      state.maskFloat = new Float32Array(rawArr);
      state.maskW = fgMask.width;
      state.maskH = fgMask.height;
      result.close();

      if (maxVal < 0.25) {
        clearBgRemovalState();
        renderAll();
        bgStatus.textContent = "No person detected — try a clear portrait photo.";
        bgStatus.className = "bg-status err";
        return;
      }

      applyCutoutFromMask();
      restoreBgBtn.classList.remove("hidden");
      featherRow.classList.remove("hidden");
      removeBgBtn.textContent = "✨ Re-run Cutout";
      bgStatus.textContent = "Background removed locally! Pick a Canvas Background below.";
      bgStatus.className = "bg-status ok";
    } catch (err) {
      console.error("Background removal failed:", err);
      bgStatus.textContent = "Could not load AI model (check internet for first-time model load).";
      bgStatus.className = "bg-status err";
      removeBgBtn.textContent = "✨ Remove Background";
    } finally {
      removeBgBtn.disabled = false;
    }
  }

  function loadImageFromFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      state.originalImg = img;
      state.img = img;
      clearBgRemovalState();
      state.fileName = file.name.replace(/\.[^.]+$/, "") || "photo";
      setControlsEnabled(true);
      resetAdjustments();
    };
    img.src = url;
  }

  function createSamplePortrait() {
    const c = document.createElement("canvas");
    c.width = 900;
    c.height = 1100;
    const ctx = c.getContext("2d");

    // Soft studio background
    const grad = ctx.createLinearGradient(0, 0, 0, c.height);
    grad.addColorStop(0, "#f8fafc");
    grad.addColorStop(1, "#e2e8f0");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, c.width, c.height);

    // Shoulders / jacket
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.ellipse(450, 1080, 320, 260, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    // Shirt collar
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(360, 840);
    ctx.lineTo(450, 960);
    ctx.lineTo(540, 840);
    ctx.closePath();
    ctx.fill();

    // Neck
    ctx.fillStyle = "#e0ac69";
    ctx.fillRect(400, 690, 100, 170);

    // Head
    ctx.fillStyle = "#f1c27d";
    ctx.beginPath();
    ctx.ellipse(450, 510, 155, 200, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = "#33221a";
    ctx.beginPath();
    ctx.ellipse(450, 385, 162, 115, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(390, 495, 13, 0, Math.PI * 2);
    ctx.arc(510, 495, 13, 0, Math.PI * 2);
    ctx.fill();

    // Smile
    ctx.strokeStyle = "#8d5524";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(450, 585, 45, 0.2, Math.PI - 0.2);
    ctx.stroke();

    const img = new Image();
    img.onload = () => {
      state.originalImg = img;
      state.img = img;
      clearBgRemovalState();
      state.fileName = "sample-portrait";
      setControlsEnabled(true);
      resetAdjustments();
    };
    img.src = c.toDataURL("image/png");
  }

  function dataUrlToBlob(dataUrl) {
    const parts = dataUrl.split(",");
    const mimeMatch = parts[0].match(/:(.*?);/);
    const mime = mimeMatch ? mimeMatch[1] : "image/jpeg";
    const bin = atob(parts[1]);
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return new Blob([bytes], { type: mime });
  }

  function downloadCanvas(canvas, suffix) {
    const mime = formatSelect.value;
    const ext = mime === "image/png" ? "png" : "jpg";
    const fileName = `${state.fileName}-${suffix}.${ext}`;
    const dataUrl = getEncodedDataUrl(canvas, mime);
    const blob = dataUrlToBlob(dataUrl);

    const isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    if (isIOS && typeof navigator.share === "function" && typeof File === "function") {
      try {
        const file = new File([blob], fileName, { type: mime });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator
            .share({ files: [file], title: fileName })
            .catch((err) => {
              if (err && err.name !== "AbortError") {
                triggerBlobDownload(blob, fileName, true);
              }
            });
          return;
        }
      } catch (_) {
        // Fallback to blob download below
      }
    }

    triggerBlobDownload(blob, fileName, isIOS);
  }

  function triggerBlobDownload(blob, fileName, openInTabOnIOS) {
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = blobUrl;
    if (openInTabOnIOS) {
      link.target = "_blank";
      link.rel = "noopener";
    } else {
      link.download = fileName;
    }
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
  }

  // Camera Capture
  async function startCameraStream() {
    if (state.cameraStream) {
      state.cameraStream.getTracks().forEach((t) => t.stop());
      state.cameraStream = null;
    }
    cameraError.classList.add("hidden");
    cameraVideo.classList.toggle("rear", state.cameraFacing === "environment");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: state.cameraFacing, width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false
      });
      state.cameraStream = stream;
      cameraVideo.srcObject = stream;
    } catch (err) {
      cameraError.textContent = "Live camera blocked/unavailable — tap '📱 Phone Camera' below to use your device camera.";
      cameraError.classList.remove("hidden");
    }
  }

  async function openCamera() {
    cameraModal.classList.remove("hidden");
    await startCameraStream();
  }

  function closeCamera() {
    if (state.cameraStream) {
      state.cameraStream.getTracks().forEach((t) => t.stop());
      state.cameraStream = null;
    }
    cameraVideo.srcObject = null;
    cameraModal.classList.add("hidden");
  }

  function captureFromCamera() {
    if (!cameraVideo.videoWidth) return;
    const c = document.createElement("canvas");
    c.width = cameraVideo.videoWidth;
    c.height = cameraVideo.videoHeight;
    const ctx = c.getContext("2d");
    if (state.cameraFacing === "user") {
      // Mirror horizontally to match selfie preview
      ctx.translate(c.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(cameraVideo, 0, 0);
    closeCamera();

    const img = new Image();
    img.onload = () => {
      state.originalImg = img;
      state.img = img;
      clearBgRemovalState();
      state.fileName = "camera-photo";
      setControlsEnabled(true);
      resetAdjustments();
    };
    img.src = c.toDataURL("image/png");
  }

  // Auto-Center Face (Local AI)
  async function ensureFaceDetector() {
    if (state.faceDetector) return state.faceDetector;
    const vision = await import(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs"
    );
    const fileset = await vision.FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm"
    );
    state.faceDetector = await vision.FaceDetector.createFromOptions(fileset, {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite",
        delegate: "GPU"
      },
      runningMode: "IMAGE"
    });
    return state.faceDetector;
  }

  async function autoCenterFace() {
    if (!state.originalImg) return;
    const origText = autoFaceBtn.textContent;
    autoFaceBtn.disabled = true;
    autoFaceBtn.textContent = "Detecting face locally...";
    try {
      const detector = await ensureFaceDetector();
      const res = detector.detect(state.originalImg);
      const det = res.detections && res.detections[0];
      if (!det || !det.boundingBox) {
        bgStatus.textContent = "No face detected — drag and zoom manually.";
        bgStatus.className = "bg-status err";
        return;
      }

      const spec = getTargetSpec();
      const dims = getImgDims(state.originalImg);
      const bb = det.boundingBox;
      // Target face box height ~ 46% of crop height
      const desiredFaceH = spec.pxH * 0.46;
      const targetScale = desiredFaceH / bb.height;
      state.stepRotate = 0;
      state.fineRotate = 0;
      state.flipH = false;
      state.baseScale = Math.max(spec.pxW / dims.w, spec.pxH / dims.h);
      state.zoom = Math.min(4, Math.max(0.2, targetScale / state.baseScale));

      const faceCenterX = bb.originX + bb.width / 2;
      const faceCenterY = bb.originY + bb.height * 0.44;
      const totalScale = state.baseScale * state.zoom;
      state.offsetX = (dims.w / 2 - faceCenterX) * totalScale;
      state.offsetY = (dims.h / 2 - faceCenterY) * totalScale - spec.pxH * 0.05;

      syncSliders();
      renderAll();
      bgStatus.textContent = "Face centered locally!";
      bgStatus.className = "bg-status ok";
    } catch (err) {
      console.error("Face detection failed:", err);
      bgStatus.textContent = "Could not run local face detector.";
      bgStatus.className = "bg-status err";
    } finally {
      autoFaceBtn.disabled = false;
      autoFaceBtn.textContent = origText;
    }
  }

  // Event Wiring
  dropZone.addEventListener("click", () => fileInput.click());
  dropZone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });
  fileInput.addEventListener("change", (e) => {
    if (e.target.files[0]) loadImageFromFile(e.target.files[0]);
  });

  ["dragenter", "dragover"].forEach((evt) => {
    dropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropZone.classList.add("dragover");
    });
  });
  ["dragleave", "drop"].forEach((evt) => {
    dropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropZone.classList.remove("dragover");
    });
  });
  dropZone.addEventListener("drop", (e) => {
    const file = e.dataTransfer.files[0];
    if (file) loadImageFromFile(file);
  });

  sampleBtn.addEventListener("click", createSamplePortrait);
  resetAllBtn.addEventListener("click", resetAdjustments);
  cameraBtn.addEventListener("click", openCamera);
  closeCameraBtn.addEventListener("click", closeCamera);
  cancelCameraBtn.addEventListener("click", closeCamera);
  captureBtn.addEventListener("click", captureFromCamera);
  switchCameraBtn.addEventListener("click", async () => {
    state.cameraFacing = state.cameraFacing === "user" ? "environment" : "user";
    await startCameraStream();
  });
  nativeCameraBtn.addEventListener("click", () => nativeCameraInput.click());
  nativeCameraInput.addEventListener("change", (e) => {
    if (e.target.files[0]) {
      closeCamera();
      loadImageFromFile(e.target.files[0]);
    }
  });
  autoFaceBtn.addEventListener("click", autoCenterFace);

  // Hold to Compare Original
  function setComparing(active) {
    if (!state.originalImg || state.comparingOriginal === active) return;
    state.comparingOriginal = active;
    renderEditor();
    renderPreview();
  }
  compareBtn.addEventListener("pointerdown", () => setComparing(true));
  compareBtn.addEventListener("pointerup", () => setComparing(false));
  compareBtn.addEventListener("pointerleave", () => setComparing(false));
  compareBtn.addEventListener("pointercancel", () => setComparing(false));

  presetSelect.addEventListener("change", () => {
    state.presetId = presetSelect.value;
    customSizeBox.classList.toggle("hidden", state.presetId !== "custom");
    updateSpecBadge();
    fitImageToCrop();
    renderAll();
  });

  [customW, customH, customUnit].forEach((el) => {
    el.addEventListener("input", () => {
      updateSpecBadge();
      fitImageToCrop();
      renderAll();
    });
  });

  zoomRange.addEventListener("input", () => {
    state.zoom = Number(zoomRange.value);
    zoomVal.textContent = `${Math.round(state.zoom * 100)}%`;
    renderAll();
  });

  rotateRange.addEventListener("input", () => {
    state.fineRotate = Number(rotateRange.value);
    rotateVal.textContent = `${state.fineRotate}°`;
    renderAll();
  });

  rotLeftBtn.addEventListener("click", () => {
    state.stepRotate = (state.stepRotate - 90) % 360;
    fitImageToCrop();
    renderAll();
  });

  rotRightBtn.addEventListener("click", () => {
    state.stepRotate = (state.stepRotate + 90) % 360;
    fitImageToCrop();
    renderAll();
  });

  flipHBtn.addEventListener("click", () => {
    state.flipH = !state.flipH;
    renderAll();
  });

  centerBtn.addEventListener("click", () => {
    fitImageToCrop();
    renderAll();
  });

  brightnessRange.addEventListener("input", () => {
    state.brightness = Number(brightnessRange.value);
    brightnessVal.textContent = `${state.brightness}%`;
    renderAll();
  });

  contrastRange.addEventListener("input", () => {
    state.contrast = Number(contrastRange.value);
    contrastVal.textContent = `${state.contrast}%`;
    renderAll();
  });

  swatches.forEach((btn) => {
    btn.addEventListener("click", () => {
      swatches.forEach((s) => s.classList.remove("active"));
      btn.classList.add("active");
      state.bgColor = btn.dataset.color;
      bgColorInput.value = state.bgColor;
      renderAll();
    });
  });

  bgColorInput.addEventListener("input", () => {
    swatches.forEach((s) => s.classList.remove("active"));
    state.bgColor = bgColorInput.value;
    renderAll();
  });

  guidesToggle.addEventListener("change", () => {
    state.showGuides = guidesToggle.checked;
    renderEditor();
  });

  removeBgBtn.addEventListener("click", removeBackgroundLocal);
  restoreBgBtn.addEventListener("click", () => {
    clearBgRemovalState();
    renderAll();
  });
  featherRange.addEventListener("input", () => {
    state.bgFeather = Number(featherRange.value);
    featherVal.textContent = `${state.bgFeather} px`;
    if (state.bgRemoved) applyCutoutFromMask();
  });

  // Name & Date Strip
  const today = new Date();
  const dd = String(today.getDate()).padStart(2, "0");
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  stampDate.value = `${dd}-${mm}-${today.getFullYear()}`;
  state.stampDate = stampDate.value;

  stampToggle.addEventListener("change", () => {
    state.stampEnabled = stampToggle.checked;
    stampBox.classList.toggle("hidden", !state.stampEnabled);
    renderAll();
  });
  stampName.addEventListener("input", () => {
    state.stampName = stampName.value;
    renderAll();
  });
  stampDate.addEventListener("input", () => {
    state.stampDate = stampDate.value;
    renderAll();
  });

  function getPinchDistance() {
    const pts = Array.from(state.pointers.values());
    if (pts.length < 2) return 0;
    return Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
  }

  // Pointer drag, pinch-to-zoom & wheel zoom on editor canvas
  editorCanvas.addEventListener("pointerdown", (e) => {
    if (!state.img) return;
    state.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    editorCanvas.setPointerCapture(e.pointerId);

    if (state.pointers.size === 1) {
      state.dragging = true;
      state.dragStartX = e.clientX;
      state.dragStartY = e.clientY;
      state.dragOriginX = state.offsetX;
      state.dragOriginY = state.offsetY;
    } else if (state.pointers.size === 2) {
      state.dragging = false;
      state.pinchStartDist = getPinchDistance();
      state.pinchStartZoom = state.zoom;
    }
  });

  editorCanvas.addEventListener("pointermove", (e) => {
    if (!state.pointers.has(e.pointerId)) return;
    state.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (state.pointers.size === 2 && state.pinchStartDist > 0) {
      const dist = getPinchDistance();
      const ratio = dist / state.pinchStartDist;
      state.zoom = Math.min(4, Math.max(0.2, +(state.pinchStartZoom * ratio).toFixed(2)));
      syncSliders();
      renderAll();
      return;
    }

    if (!state.dragging || state.pointers.size !== 1) return;
    const rect = getEditorCropRect();
    const canvasRect = editorCanvas.getBoundingClientRect();
    const cssToCanvas = editorCanvas.width / canvasRect.width;
    const dx = (e.clientX - state.dragStartX) * cssToCanvas * rect.scaleToSpec;
    const dy = (e.clientY - state.dragStartY) * cssToCanvas * rect.scaleToSpec;
    state.offsetX = state.dragOriginX + dx;
    state.offsetY = state.dragOriginY + dy;
    renderAll();
  });

  function handlePointerEnd(e) {
    state.pointers.delete(e.pointerId);
    if (editorCanvas.hasPointerCapture(e.pointerId)) {
      editorCanvas.releasePointerCapture(e.pointerId);
    }
    if (state.pointers.size === 1) {
      const remaining = Array.from(state.pointers.values())[0];
      state.dragging = true;
      state.dragStartX = remaining.x;
      state.dragStartY = remaining.y;
      state.dragOriginX = state.offsetX;
      state.dragOriginY = state.offsetY;
    } else {
      state.dragging = false;
      state.pinchStartDist = 0;
    }
  }

  editorCanvas.addEventListener("pointerup", handlePointerEnd);
  editorCanvas.addEventListener("pointercancel", handlePointerEnd);

  editorCanvas.addEventListener(
    "wheel",
    (e) => {
      if (!state.img) return;
      e.preventDefault();
      const delta = -Math.sign(e.deltaY) * 0.08;
      state.zoom = Math.min(4, Math.max(0.2, +(state.zoom + delta).toFixed(2)));
      syncSliders();
      renderAll();
    },
    { passive: false }
  );

  // Stage Tabs
  function switchTab(tab) {
    state.activeTab = tab;
    tabCrop.classList.toggle("active", tab === "crop");
    tabSheet.classList.toggle("active", tab === "sheet");
    tabCrop.setAttribute("aria-selected", String(tab === "crop"));
    tabSheet.setAttribute("aria-selected", String(tab === "sheet"));
    cropStageWrap.classList.toggle("hidden", tab !== "crop");
    sheetStageWrap.classList.toggle("hidden", tab !== "sheet");
    stageHint.textContent =
      tab === "crop"
        ? "Drag image to position • Scroll to zoom"
        : "Printable sheet preview with automatic layout";
    renderAll();
  }

  tabCrop.addEventListener("click", () => switchTab("crop"));
  tabSheet.addEventListener("click", () => switchTab("sheet"));

  // Export controls
  formatSelect.addEventListener("change", () => {
    const isJpg = formatSelect.value === "image/jpeg";
    qualityRow.classList.toggle("hidden", !isJpg);
    targetSizeRow.classList.toggle("hidden", !isJpg);
    if (state.img) updateSizeEstimate(getTargetSpec());
  });

  qualityRange.addEventListener("input", () => {
    qualityVal.textContent = `${qualityRange.value}%`;
    if (state.img) updateSizeEstimate(getTargetSpec());
  });

  maxKbSelect.addEventListener("change", () => {
    const hasLimit = Number(maxKbSelect.value) > 0;
    qualityRange.disabled = hasLimit;
    if (state.img) updateSizeEstimate(getTargetSpec());
  });

  [sheetSelect, cutLinesToggle].forEach((el) => {
    el.addEventListener("change", () => {
      if (state.activeTab === "sheet") buildSheetCanvas(sheetCanvas, 840);
    });
  });

  downloadSingleBtn.addEventListener("click", () => {
    if (!state.img) return;
    const spec = getTargetSpec();
    const out = document.createElement("canvas");
    out.width = spec.pxW;
    out.height = spec.pxH;
    renderCroppedToContext(out.getContext("2d"), out.width, out.height);
    downloadCanvas(out, spec.id);
  });

  downloadSheetBtn.addEventListener("click", () => {
    if (!state.img) return;
    const out = document.createElement("canvas");
    buildSheetCanvas(out, null);
    downloadCanvas(out, `${state.presetId}-${sheetSelect.value}-sheet`);
  });

  // Boot
  if (defaultMaxKb && defaultMaxKb !== "0") {
    maxKbSelect.value = defaultMaxKb;
    qualityRange.disabled = true;
  }
  initPresets();
  customSizeBox.classList.toggle("hidden", state.presetId !== "custom");
  renderAll();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
