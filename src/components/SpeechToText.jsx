import { useRef, useState } from "react";

export default function SpeechToText() {
  const recognitionRef = useRef(null);
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [status, setStatus] = useState("");

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setStatus("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let finalText = "";

      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalText += event.results[i][0].transcript + " ";
        }
      }

      if (finalText) {
        setText((prev) => prev + finalText);
      }
    };

    recognition.onerror = () => {
      setStatus("Microphone or speech recognition error.");
      setListening(false);
    };

    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    recognition.start();

    setListening(true);
    setStatus("Listening...");
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
    setStatus("Recording stopped.");
  };

  return (
    <div className="communication-tool-card">
      <div className="tool-icon">🎤</div>

      <h2>Speech to Text</h2>

      <p className="tool-description">
        Speak naturally and let your words appear as text.
      </p>

      <div className="tool-controls">
        <button
          onClick={startListening}
          disabled={listening}
          className="tool-primary-button"
        >
          🎤 Start Speaking
        </button>

        <button
          onClick={stopListening}
          disabled={!listening}
          className="tool-secondary-button"
        >
          Stop
        </button>
      </div>

      <p className="tool-status">{status}</p>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Your converted speech will appear here..."
        className="communication-textarea"
      />

      <div className="tool-controls">
        <button
          onClick={() => navigator.clipboard.writeText(text)}
          disabled={!text}
          className="tool-primary-button"
        >
          Copy Text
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