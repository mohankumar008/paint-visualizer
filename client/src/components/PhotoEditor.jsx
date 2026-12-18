import { useRef, useState, useEffect, useCallback } from "react";

const MAX_W = 800;

export default function PhotoEditor({ color }) {
  const canvasRef = useRef(null);
  const maskRef = useRef(null);
  const imgRef = useRef(null);
  const drawing = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  const [version, setVersion] = useState(0);
  const [hasImage, setHasImage] = useState(false);
  const [mode, setMode] = useState("mask"); // 'mask' | 'preview'
  const [brush, setBrush] = useState(25);
  const [erase, setErase] = useState(false);
  const [strength, setStrength] = useState(0.85);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    const mask = maskRef.current;
    if (!canvas || !img || !mask) return;

    const ctx = canvas.getContext("2d");
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    // temp layer: colour fill, mask area-la mattum
    const tmp = document.createElement("canvas");
    tmp.width = canvas.width;
    tmp.height = canvas.height;
    const t = tmp.getContext("2d");
    t.fillStyle = mode === "mask" ? "red" : color;
    t.fillRect(0, 0, tmp.width, tmp.height);
    t.globalCompositeOperation = "destination-in";
    t.drawImage(mask, 0, 0);

    if (mode === "mask") {
      ctx.globalAlpha = 0.45;
    } else {
      ctx.globalCompositeOperation = "multiply";
      ctx.globalAlpha = strength;
    }
    ctx.drawImage(tmp, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }, [color, mode, strength]);

  useEffect(() => {
    if (hasImage) render();
  }, [render, hasImage, version]);

  const onFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, MAX_W / img.width);
      const canvas = canvasRef.current;
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);

      const mask = document.createElement("canvas");
      mask.width = canvas.width;
      mask.height = canvas.height;

      maskRef.current = mask;
      imgRef.current = img;
      URL.revokeObjectURL(img.src);
      setMode("mask");
      setHasImage(true);
      setVersion((v) => v + 1);
    };
    img.src = URL.createObjectURL(file);
  };

  const getPos = (e) => {
    const canvas = canvasRef.current;
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) * canvas.width) / r.width,
      y: ((e.clientY - r.top) * canvas.height) / r.height,
    };
  };

  const paint = (e) => {
    if (!drawing.current || mode !== "mask") return;
    const { x, y } = getPos(e);
    const m = maskRef.current.getContext("2d");
    m.globalCompositeOperation = erase ? "destination-out" : "source-over";
    m.strokeStyle = "#000";
    m.lineWidth = brush * 2;
    m.lineCap = "round";
    m.beginPath();
    m.moveTo(last.current.x, last.current.y);
    m.lineTo(x, y);
    m.stroke();
    last.current = { x, y };
    render();
  };

  const onDown = (e) => {
    if (mode !== "mask") return;
    drawing.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    last.current = getPos(e);
    paint(e);
  };

  const onUp = () => {
    drawing.current = false;
  };

  const clearMask = () => {
    const mask = maskRef.current;
    mask.getContext("2d").clearRect(0, 0, mask.width, mask.height);
    render();
  };

  return (
    <div className="photo">
      <input type="file" accept="image/*" onChange={onFile} />

      {!hasImage && (
        <p className="hint">
          Unga veetu photo upload pannunga (wall clear-a theriyura photo
          nalladhu).
        </p>
      )}

      <canvas
        ref={canvasRef}
        className="photo-canvas"
        style={{
          display: hasImage ? "block" : "none",
          cursor: mode === "mask" ? "crosshair" : "default",
        }}
        onPointerDown={onDown}
        onPointerMove={paint}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      />

      {hasImage && (
        <div className="tools">
          <div className="parts">
            <button
              className={mode === "mask" ? "active" : ""}
              onClick={() => setMode("mask")}
            >
              1. Wall mark pannu
            </button>
            <button
              className={mode === "preview" ? "active" : ""}
              onClick={() => setMode("preview")}
            >
              2. Colour preview
            </button>
          </div>

          {mode === "mask" ? (
            <>
              <label>
                Brush size: {brush}
                <input
                  type="range"
                  min="5"
                  max="80"
                  value={brush}
                  onChange={(e) => setBrush(+e.target.value)}
                />
              </label>
              <div className="parts">
                <button
                  className={!erase ? "active" : ""}
                  onClick={() => setErase(false)}
                >
                  Brush
                </button>
                <button
                  className={erase ? "active" : ""}
                  onClick={() => setErase(true)}
                >
                  Eraser
                </button>
                <button onClick={clearMask}>Clear mask</button>
              </div>
            </>
          ) : (
            <label>
              Colour strength: {Math.round(strength * 100)}%
              <input
                type="range"
                min="0.3"
                max="1"
                step="0.05"
                value={strength}
                onChange={(e) => setStrength(+e.target.value)}
              />
            </label>
          )}
        </div>
      )}
    </div>
  );
}
