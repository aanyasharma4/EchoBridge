import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ISLRecognition from "../components/ISLRecognition";
import SpeechToText from "../components/SpeechToText";
import TextToSpeech from "../components/TextToSpeech";

const tabs = [
  { id: "isl", label: "ISL Recognition", icon: "🤟", number: "01" },
  { id: "stt", label: "Speech to Text", icon: "🎤", number: "02" },
  { id: "tts", label: "Text to Speech", icon: "🔊", number: "03" },
];

function Communication() {
  const [searchParams, setSearchParams] = useSearchParams();

  const requestedTab = searchParams.get("tab");

  const activeTab = tabs.some((tab) => tab.id === requestedTab)
    ? requestedTab
    : "isl";

  useEffect(() => {
    if (!requestedTab) return;

    if (!tabs.some((tab) => tab.id === requestedTab)) {
      setSearchParams({}, { replace: true });
    }
  }, [requestedTab, setSearchParams]);

  return (
    <main className="communication-page">
      <aside className="communication-sidebar">
        <span className="communication-tag">YOUR ACCESSIBILITY SPACE</span>

        <h2>Communication</h2>

        <p className="sidebar-description">
          Choose how you want to communicate.
        </p>

        <div className="communication-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSearchParams({ tab: tab.id })}
              className={`communication-tab ${
                activeTab === tab.id ? "active" : ""
              }`}
              aria-current={activeTab === tab.id ? "page" : undefined}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
              <span className="tab-number">{tab.number}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-note">
          <span>💜</span>
          <p>Every voice deserves to be heard.</p>
        </div>
      </aside>

      <section className="communication-content">
        <div className="communication-heading">
          <span className="section-tag">COMMUNICATION TOOLS</span>

          <h1>
            Connect your way<span>.</span>
          </h1>

          <p>
            Accessible tools that bring people closer through signs,
            speech and text.
          </p>
        </div>

        <div className="communication-workspace">
          {activeTab === "isl" && <ISLRecognition />}
          {activeTab === "stt" && <SpeechToText />}
          {activeTab === "tts" && <TextToSpeech />}
        </div>
      </section>
    </main>
  );
}

export default Communication;