import { useState, useRef, useEffect } from "react";
import Intro from "./Intro";
import HeartGame from "./HeartGame";
import YesScene from "./YesScene";
import "./index.css";

export default function App() {
  const [stage, setStage] = useState("intro");
  const audioRef = useRef(null);

  useEffect(() => {
    if (stage === "yes" && audioRef.current) audioRef.current.play();
  }, [stage]);

  return (
    <div className="app">
      <audio ref={audioRef} src="/music.mp3" loop />

      <div className="centered-container">
        {stage === "intro" && <Intro onNext={() => setStage("game")} />}
        {stage === "game" && <HeartGame onComplete={() => setStage("yes")} />}
        {stage === "yes" && <YesScene />}
      </div>
    </div>
  );
}
