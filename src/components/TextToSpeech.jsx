import { useState } from "react";

export default function TextToSpeech() {
  const [text, setText] = useState("");
  const [speaking, setSpeaking] = useState(false);

  const speak = () => {
    if (!text.trim()) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  return (
    <div className="communication-tool-card">
      <div className="tool-icon">🔊</div>

      <h2>Text to Speech</h2>

      <p className="tool-description">
        Type your message and let EchoBridge speak it aloud.
      </p>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter the text you want spoken..."
        className="communication-textarea"
      />

      <div className="tool-controls">
        <button
          onClick={speak}
          disabled={!text.trim() || speaking}
          className="tool-primary-button"
        >
          🔊 Speak
        </button>

        <button
          onClick={stop}
          className="tool-secondary-button"
        >
          Stop
        </button>

        <button
          onClick={() => setText("")}
          className="tool-secondary-button"
        >
          Clear
        </button>
      </div>
    </div>
  );
}