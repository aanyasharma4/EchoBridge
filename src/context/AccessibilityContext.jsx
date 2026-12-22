import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

const AccessibilityContext = createContext(null);

export function AccessibilityProvider({ children }) {
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [readAloudEnabled, setReadAloudEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  // Stop speech when read-aloud mode is disabled.
  useEffect(() => {
    if (!readAloudEnabled && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, [readAloudEnabled]);

  // Read focused or hovered elements.
  useEffect(() => {
    if (!readAloudEnabled || !("speechSynthesis" in window)) {
      return;
    }

    const handleRead = (event) => {
      const element = event.target.closest(
        "a, button, input, select, textarea, [data-read-aloud]"
      );

      if (!element) return;

      if (
        element.disabled ||
        element.getAttribute("aria-hidden") === "true"
      ) {
        return;
      }

      const text =
        element.getAttribute("aria-label") ||
        element.getAttribute("data-read-aloud") ||
        element.innerText ||
        element.getAttribute("placeholder") ||
        element.getAttribute("title");

      if (!text?.trim()) return;

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text.trim());
      utterance.rate = 1;
      utterance.pitch = 1;

      window.speechSynthesis.speak(utterance);
    };

    document.addEventListener("focusin", handleRead);
    document.addEventListener("mouseover", handleRead);

    return () => {
      document.removeEventListener("focusin", handleRead);
      document.removeEventListener("mouseover", handleRead);
    };
  }, [readAloudEnabled]);

  const announce = useCallback((message) => {
    setAnnouncement(message);
    }, []);

  const value = {
    voiceEnabled,
    setVoiceEnabled,
    readAloudEnabled,
    setReadAloudEnabled,
    isListening,
    setIsListening,
    announcement,
    announce,
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);

  if (!context) {
    throw new Error(
      "useAccessibility must be used inside AccessibilityProvider"
    );
  }

  return context;
}