import { useState, useRef, useEffect } from "react";
import Particles from "./Particles";

export default function HeartGame({ onComplete }) {
  const [noButtons, setNoButtons] = useState([{ id: 1, x: 0, y: 0, size: 1 }]);
  const cardRef = useRef(null);

  // Teleport No button inside card boundaries
  const teleportNo = (id) => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    const cardWidth = card.offsetWidth;
    const cardHeight = card.offsetHeight;

    const padding = 20; // prevent touching edges

    const newX = Math.random() * (cardWidth - 2 * padding) - cardWidth / 2 + padding;
    const newY = Math.random() * (cardHeight - 2 * padding) - cardHeight / 2 + padding;

    setNoButtons((prev) =>
      prev.map((btn) =>
        btn.id === id
          ? { ...btn, x: newX, y: newY }
          : btn
      )
    );
  };

  // Split button if clicked
  const splitNo = (id) => {
    setNoButtons((prev) => {
      const btn = prev.find((b) => b.id === id);
      if (!btn) return prev;

      const newSize = btn.size * 0.6;

      const newButtons = [
        { id: Math.random(), x: 0, y: 0, size: newSize },
        { id: Math.random(), x: 0, y: 0, size: newSize },
        { id: Math.random(), x: 0, y: 0, size: newSize },
      ];

      return prev.filter((b) => b.id !== id).concat(newButtons);
    });
  };

  return (
    <div ref={cardRef} className="card game-card" style={{ position: "relative" }}>
      <Particles count={40} />
      <h1 className="game-text">💖 Will You Be My Valentine? 💖</h1>
      <p className="game-text">Every moment with you feels special 💕</p>

      <div style={{ marginTop: "25px", position: "relative", height: "150px" }}>
        {/* Yes Button */}
        <button className="btn yes" onClick={onComplete}>
          Yes 💘
        </button>

        {/* No Buttons inside card */}
        {noButtons.map((btn) => (
          <button
            key={btn.id}
            className="btn no"
            style={{
              position: "absolute",
              left: `calc(50% + ${btn.x}px)`,
              top: `calc(50% + ${btn.y}px)`,
              transform: `translate(-50%, -50%) scale(${btn.size})`,
            }}
            onMouseEnter={() => teleportNo(btn.id)}
            onClick={() => splitNo(btn.id)}
          >
            No 😜
          </button>
        ))}
      </div>
    </div>
  );
}
