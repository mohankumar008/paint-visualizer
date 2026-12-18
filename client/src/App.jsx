import { useState } from "react";
import HouseSvg from "./components/HouseSvg";
import PhotoEditor from "./components/PhotoEditor";
import { PARTS, DEFAULT_COLORS, PALETTE } from "./data/colors";
import "./App.css";

export default function App() {
  const [colors, setColors] = useState(DEFAULT_COLORS);
  const [activePart, setActivePart] = useState("walls");
  const [view, setView] = useState("demo"); // 'demo' | 'photo'

  const applyColor = (hex) => {
    const part = view === "photo" ? "walls" : activePart;
    setColors((prev) => ({ ...prev, [part]: hex }));
  };

  return (
    <main className="app">
      <h1>House Paint Visualizer</h1>

      <div className="parts tabs">
        <button
          className={view === "demo" ? "active" : ""}
          onClick={() => setView("demo")}
        >
          Demo house
        </button>
        <button
          className={view === "photo" ? "active" : ""}
          onClick={() => setView("photo")}
        >
          My photo
        </button>
      </div>

      <div className="layout">
        {view === "demo" ? (
          <HouseSvg colors={colors} />
        ) : (
          <PhotoEditor color={colors.walls} />
        )}

        <section className="panel">
          {view === "demo" && (
            <div className="parts">
              {PARTS.map((p) => (
                <button
                  key={p.key}
                  className={activePart === p.key ? "active" : ""}
                  onClick={() => setActivePart(p.key)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}

          <div className="swatches">
            {PALETTE.map((c) => (
              <button
                key={c.hex}
                className="swatch"
                style={{ background: c.hex }}
                title={c.name}
                aria-label={c.name}
                onClick={() => applyColor(c.hex)}
              />
            ))}
          </div>

          <button className="reset" onClick={() => setColors(DEFAULT_COLORS)}>
            Reset
          </button>
        </section>
      </div>
    </main>
  );
}
