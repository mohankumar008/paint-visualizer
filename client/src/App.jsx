import { useState } from "react";
import HouseSvg from "./components/HouseSvg";
import { PARTS, DEFAULT_COLORS, PALETTE } from "./data/colors";
import "./App.css";

export default function App() {
  const [colors, setColors] = useState(DEFAULT_COLORS);
  const [activePart, setActivePart] = useState("walls");

  const applyColor = (hex) => {
    setColors((prev) => ({ ...prev, [activePart]: hex }));
  };

  return (
    <main className="app">
      <h1>House Paint Visualizer</h1>

      <div className="layout">
        <HouseSvg colors={colors} />

        <section className="panel">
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