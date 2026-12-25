import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

const recommendedCommunities = [
  {
    id: 1,
    name: "ISL Learners",
    description: "Learn, practice and share Indian Sign Language.",
    members: 245,
    icon: "🤟",
    color: "lavender",
  },
  {
    id: 2,
    name: "Deaf & Hard of Hearing",
    description: "A welcoming space to connect and support each other.",
    members: 380,
    icon: "💜",
    color: "pink",
  },
  {
    id: 3,
    name: "Accessibility Advocates",
    description: "Discuss accessibility, inclusion and new ideas.",
    members: 190,
    icon: "🌍",
    color: "blue",
  },
  {
    id: 4,
    name: "Student Corner",
    description: "Connect with students, share experiences and learn.",
    members: 156,
    icon: "🎓",
    color: "yellow",
  },
];

const initialMessages = {
  1: [
    {
      id: 1,
      sender: "Aarav",
      text: "Hello everyone! Welcome to ISL Learners.",
      time: "10:30 AM",
    },
    {
      id: 2,
      sender: "Meera",
      text: "Does anyone have tips for learning new signs?",
      time: "10:35 AM",
    },
  ],
  2: [
    {
      id: 1,
      sender: "Riya",
      text: "Welcome! This is a safe space to connect.",
      time: "11:00 AM",
    },
  ],
  3: [
    {
      id: 1,
      sender: "Kabir",
      text: "What accessibility features would you like to see in more apps?",
      time: "09:45 AM",
    },
  ],
  4: [
    {
      id: 1,
      sender: "Ananya",
      text: "Welcome to Student Corner!",
      time: "12:00 PM",
    },
  ],
};

function Community() {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeSection =
    searchParams.get("section") === "my"
      ? "my"
      : "recommended";

  const [joinedCommunities, setJoinedCommunities] = useState([]);
  const [activeCommunity, setActiveCommunity] = useState(null);
  const [messages, setMessages] = useState(initialMessages);
  const [message, setMessage] = useState("");
  const [listening, setListening] = useState(false);

  const recognitionRef = useRef(null);

  const joinCommunity = (community) => {
    setJoinedCommunities((prev) =>
      prev.some((item) => item.id === community.id)
        ? prev
        : [...prev, community]
    );

    setActiveCommunity(community);
    setSearchParams({ section: "my" });
  };

  const readMessage = (text) => {
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";

    window.speechSynthesis.speak(utterance);
  };

  const startSpeechRecognition = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setMessage((prev) =>
        prev ? `${prev} ${transcript}` : transcript
      );
    };

    recognition.onend = () => setListening(false);

    recognition.onerror = () => setListening(false);

    recognitionRef.current = recognition;
    recognition.start();

    setListening(true);
  };

  const sendMessage = () => {
    if (!message.trim() || !activeCommunity) return;

    const newMessage = {
      id: Date.now(),
      sender: "You",
      text: message.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => ({
      ...prev,
      [activeCommunity.id]: [
        ...(prev[activeCommunity.id] || []),
        newMessage,
      ],
    }));

    setMessage("");
  };

  return (
    <main className="community-page">

      {/* SIDEBAR */}
      <aside className="community-sidebar">

        <span className="community-tag">
          YOUR COMMUNITY SPACE
        </span>

        <h2>Community</h2>

        <p className="community-sidebar-description">
          Connect, communicate and grow together.
        </p>

        <div className="community-navigation">

          <button
            className={`community-nav-button ${
              activeSection === "recommended" ? "active" : ""
            }`}
            onClick={() => {
              setSearchParams({ section: "recommended" });
              setActiveCommunity(null);
            }}
          >
            <span>🌟</span>
            Recommended Communities
          </button>

          <button
            className={`community-nav-button ${
              activeSection === "my" ? "active" : ""
            }`}
            onClick={() => {
              setSearchParams({ section: "my" });
              setActiveCommunity(null);
            }}
          >
            <span>💬</span>
            My Communities

            <span className="community-count">
              {joinedCommunities.length}
            </span>
          </button>

        </div>

        <div className="community-sidebar-note">
          💜 Every connection matters.
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <section className="community-content">

        <div className="community-heading">

          <span className="section-tag">
            {activeSection === "recommended"
              ? "DISCOVER YOUR PEOPLE"
              : "YOUR CONNECTIONS"}
          </span>

          <h1>
            {activeSection === "recommended"
              ? "Find your community."
              : "Your communities."}
          </h1>

          <p>
            {activeSection === "recommended"
              ? "Discover spaces where you belong, learn and connect."
              : "Continue conversations with your communities."}
          </p>

        </div>

        {/* RECOMMENDED COMMUNITIES */}
        {activeSection === "recommended" && (

          <div className="community-grid">

            {recommendedCommunities.map((community) => {

              const joined = joinedCommunities.some(
                (item) => item.id === community.id
              );

              return (
                <div
                  className="community-card"
                  key={community.id}
                  data-read-aloud={`${community.name}. ${community.description}. ${community.members + (joined ? 1 : 0)} members.`}
                >

                  <div className={`community-card-icon ${community.color}`}>
                    {community.icon}
                  </div>

                  <h3>{community.name}</h3>

                  <p>{community.description}</p>

                  <div className="community-card-footer">

                    <span>
                      👥 {community.members + (joined ? 1 : 0)} members
                    </span>

                    <button
                      className="community-join-button"
                      disabled={joined}
                      onClick={() => joinCommunity(community)}
                    >
                      {joined ? "Joined ✓" : "Join Community"}
                    </button>

                  </div>

                </div>
              );
            })}

          </div>
        )}

        {/* MY COMMUNITIES */}
        {activeSection === "my" && (

          <div className="my-communities-layout">

            <div className="joined-community-list">

              {joinedCommunities.length === 0 ? (

                <div className="community-empty">
                  <span>💬</span>
                  <h3>No communities joined yet</h3>
                  <p>
                    Explore recommended communities and find your people.
                  </p>

                  <button
                    className="community-join-button"
                    onClick={() =>
                      setSearchParams({ section: "recommended" })
                    }
                  >
                    Explore Communities
                  </button>
                </div>

              ) : (

                joinedCommunities.map((community) => (

                  <button
                    key={community.id}
                    className={`joined-community ${
                      activeCommunity?.id === community.id ? "selected" : ""
                    }`}
                    onClick={() => setActiveCommunity(community)}
                  >

                    <span className={`community-card-icon ${community.color}`}>
                      {community.icon}
                    </span>

                    <span className="joined-community-info">
                      <strong>{community.name}</strong>
                      <small>{community.members + 1} members</small>
                    </span>

                    <span>›</span>

                  </button>

                ))

              )}

            </div>

            {/* CHAT WINDOW */}
            {activeCommunity && (

              <div className="community-chat">

                <div className="chat-header">

                  <div>
                    <h3>
                      {activeCommunity.icon} {activeCommunity.name}
                    </h3>

                    <span>
                      {activeCommunity.members + 1} members
                    </span>
                  </div>

                  <span className="chat-online">
                    ● Group Chat
                  </span>

                </div>

                <div className="chat-messages">

                  {(messages[activeCommunity.id] || []).map((msg) => (

                    <div
                      key={msg.id}
                      className={`chat-message ${
                        msg.sender === "You" ? "my-message" : ""
                      }`}
                    >

                      <div className="message-content">

                        <strong>{msg.sender}</strong>

                        <p>{msg.text}</p>

                        <small>{msg.time}</small>

                      </div>

                      <button
                        className="message-read-button"
                        onClick={() => readMessage(msg.text)}
                        aria-label={`Read message from ${msg.sender} aloud`}
                        title="Read aloud"
                      >
                        🔊
                      </button>

                    </div>

                  ))}

                </div>

                {/* MESSAGE INPUT */}
                <div className="chat-input-area">

                  <button
                    className={`chat-mic-button ${
                      listening ? "listening" : ""
                    }`}
                    onClick={startSpeechRecognition}
                    aria-label="Speak to type message"
                    title="Speak to type"
                  >
                    🎤
                  </button>

                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") sendMessage();
                    }}
                    placeholder="Type your message..."
                    aria-label="Type your message"
                  />

                  <button
                    className="chat-send-button"
                    onClick={sendMessage}
                    disabled={!message.trim()}
                  >
                    ➤
                  </button>

                </div>

              </div>

            )}

          </div>

        )}

      </section>

    </main>
  );
}

export default Community;