const features = [
  {
    id: "communication",
    number: "01",
    title: "Communication",
    description:
      "Break communication barriers with accessible tools for sign language, speech and text.",
    icon: "💬",
    action: "Explore Communication",
  },

  {
    id: "community",
    number: "02",
    title: "Community",
    description:
      "Connect with people, join meaningful discussions and become part of an inclusive community.",
    icon: "🤝",
    action: "Explore Community",
  },

  {
    id: "courses",
    number: "03",
    title: "Courses",
    description:
      "Discover learning resources, develop new skills and move closer to your goals.",
    icon: "📚",
    action: "Explore Courses",
  },

  {
    id: "opportunity",
    number: "04",
    title: "Opportunity",
    description:
      "Discover jobs, internships, mentorships and organisations that support inclusion.",
    icon: "🌟",
    action: "Explore Opportunities",
  },
];

function Home() {
  return (
    <main id="home">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            A world without communication barriers
          </span>

          <h1>
            Every Voice Matters.
            <br />

            <span>Every Ability Belongs.</span>
          </h1>

          <p>
            Welcome to EchoBridge — a space where people connect,
            communicate, learn and grow together. We bring accessibility
            and opportunity into one inclusive digital experience.
          </p>

          <div className="hero-buttons">

            <a href="#features" className="primary-button">
              Explore Features →
            </a>

            <a href="#community" className="secondary-button">
              Discover Our Community
            </a>

          </div>

          <div className="hero-highlight">
            <span>Accessible</span>
            <span>Inclusive</span>
            <span>Connected</span>
          </div>

        </div>

        <div className="hero-visual">

          <div className="visual-card visual-card-main">

            <div className="visual-icon">🌐</div>

            <h2>One Platform.</h2>

            <h2 className="gradient-text">Many Possibilities.</h2>

            <p>
              Your journey towards communication, connection
              and growth starts here.
            </p>

          </div>

          <div className="floating-card floating-card-top">
            💜 Everyone belongs
          </div>

          <div className="floating-card floating-card-bottom">
            ✨ Grow together
          </div>

        </div>

      </section>

      {/* Features Section */}
      <section className="features-section" id="features">

        <div className="section-heading">

          <span className="section-tag">WHAT WE OFFER</span>

          <h2>
            Everything you need,
            <span> in one place.</span>
          </h2>

          <p>
            Explore four essential spaces designed to make
            communication, learning and opportunities more accessible.
          </p>

        </div>

        <div className="features-grid">

          {features.map((feature) => (

            <article
              className="feature-card"
              id={feature.id}
              data-read-aloud={`${feature.title}. ${feature.description}. Explore ${feature.title}.`}
              key={feature.id}
            >

              <div className="feature-card-top">

                <div className="feature-icon">
                  {feature.icon}
                </div>

                <span className="feature-number">
                  {feature.number}
                </span>

              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <a href={`/${feature.id}`} className="feature-link">
                {feature.action}
              </a>

            </article>

          ))}

        </div>

      </section>

      {/* Closing Section */}
      <section className="closing-section">

        <h2>
          Your journey.
          <span> Your possibilities.</span>
        </h2>

        <p>
          Because an inclusive world is one where everyone
          gets the opportunity to participate and thrive.
        </p>

        <a href="#features" className="closing-button">
          Start Exploring →
        </a>

      </section>

    </main>
  );
}

export default Home;