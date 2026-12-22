import { useAccessibility } from "../context/AccessibilityContext";

function AccessibilityMenu() {
  const {
    voiceEnabled,
    setVoiceEnabled,
    readAloudEnabled,
    setReadAloudEnabled,
  } = useAccessibility();

  return (
    <div className="accessibility-menu">

      <details className="accessibility-dropdown">

        <summary
          aria-label="Accessibility settings"
          data-read-aloud="Accessibility settings. Open to change voice navigation and read aloud settings.">
          ♿ Accessibility
        </summary>

        <div className="accessibility-panel">

          <h3>Accessibility Settings</h3>

          <p>Choose how you want to interact with EchoBridge.</p>

          <div className="accessibility-option">

            <div>
              <strong>Voice Navigation</strong>
              <span>Navigate using spoken commands.</span>
            </div>

            <button
              type="button"
              className={`toggle ${voiceEnabled ? "active" : ""}`}
              aria-pressed={voiceEnabled}
              onClick={() => setVoiceEnabled(!voiceEnabled)}
            >
              {voiceEnabled ? "ON" : "OFF"}
            </button>

          </div>

          <div className="accessibility-option">

            <div>
              <strong>Read Aloud</strong>
              <span>Hear labels when focusing or hovering.</span>
            </div>

            <button
              type="button"
              className={`toggle ${readAloudEnabled ? "active" : ""}`}
              aria-pressed={readAloudEnabled}
              onClick={() => setReadAloudEnabled(!readAloudEnabled)}
            >
              {readAloudEnabled ? "ON" : "OFF"}
            </button>

          </div>

        </div>

      </details>

    </div>
  );
}

export default AccessibilityMenu;