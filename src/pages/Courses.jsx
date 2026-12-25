import { useState } from "react";

const courses = [
  // DEAF AND HARD OF HEARING
  {
    id: 1,
    name: "Deaf Enabled Foundation",
    category: "deaf",
    icon: "🤟",
    skills: ["Computer Skills", "English", "Life Skills"],
    description:
      "Learn basic IT, English and practical life skills through ISL-based instruction by Deaf teachers.",
    type: "Vocational Training",
    link: "https://def.org.in/",
  },
  {
    id: 2,
    name: "Noida Deaf Society",
    category: "deaf",
    icon: "💼",
    skills: ["Hospitality", "Accounting", "Retail", "Bakery", "E-commerce"],
    description:
      "Market-oriented vocational training using visual teaching methods and Deaf trainers.",
    type: "Vocational Training",
    link: "https://www.noidadeafsociety.org/",
  },
  {
    id: 3,
    name: "TEACH – Skills Development",
    category: "deaf",
    icon: "🎨",
    skills: ["Graphic Design", "UI/UX", "Accounting", "Data Analysis", "AI"],
    description:
      "Learn Canva, Photoshop, Figma, Tally, Zoho Books and AI tools through bilingual ISL and English instruction.",
    type: "Skill Development",
    link: "https://teachedu.in/",
  },
  {
    id: 4,
    name: "Ashray Akruti",
    category: "deaf",
    icon: "🎬",
    skills: ["Animation", "Photoshop", "Illustrator", "Video Editing"],
    description:
      "A multimedia and animation programme designed for hearing-impaired youth.",
    type: "Vocational Training",
    link: "https://ashrayakruti.org/",
  },
  {
    id: 5,
    name: "Helen Keller Institute",
    category: "deaf",
    icon: "💻",
    skills: ["Computer Skills", "Tally", "MS Office", "Typing", "Tailoring"],
    description:
      "Skill development programmes including computer education, Tally Prime, GST and RS-CIT.",
    type: "Skill Development",
    link: "https://hkidb.com/",
  },
  {
    id: 6,
    name: "Delhi Foundation of Deaf Women",
    category: "deaf",
    icon: "🧵",
    skills: ["Tailoring", "Handicrafts", "Garment Design", "English", "ISL"],
    description:
      "Vocational and communication training for Deaf and hard-of-hearing learners.",
    type: "Vocational Training",
    link: "https://dfdw.net/",
  },
  {
    id: 7,
    name: "ISLRTC Learning Resources",
    category: "deaf",
    icon: "📹",
    skills: ["Indian Sign Language", "Communication", "ISL Dictionary"],
    description:
      "Government-supported ISL learning resources, dictionary videos and basic self-learning materials.",
    type: "Free Learning Resource",
    link: "https://www.youtube.com/@ISLRTC",
  },

  // BLIND AND LOW VISION
  {
    id: 8,
    name: "NAB Meerut",
    category: "blind",
    icon: "🖥️",
    skills: ["Computer Skills", "MS Office", "NVDA", "JAWS", "Python"],
    description:
      "Computer education covering MS Office, screen readers, internet use and introductory programming.",
    type: "Online Course",
    link: "https://www.nabmeerut.org/",
  },
  {
    id: 9,
    name: "Vision-Aid Academy",
    category: "blind",
    icon: "🐍",
    skills: ["Python", "Braille", "Mobile Technology", "Accessibility Testing"],
    description:
      "Online and classroom programmes in technology, Braille, programming and employability.",
    type: "Online & Classroom Courses",
    link: "https://training.visionaid.org/",
  },
  {
    id: 10,
    name: "Blimey – EnAble India",
    category: "blind",
    icon: "⌨️",
    skills: ["NVDA", "JAWS", "Microsoft Word", "Excel", "PowerPoint"],
    description:
      "Free digital learning platform with practical computer and screen-reader learning modules.",
    type: "Free Learning Platform",
    link: "https://blimey.live/",
  },
  {
    id: 11,
    name: "Blind Relief Association",
    category: "blind",
    icon: "📚",
    skills: ["Computer Education", "MS Office", "Screen Readers", "Digital Literacy"],
    description:
      "Computer education and structured diploma programmes for learners with visual impairment.",
    type: "Computer Education",
    link: "https://blindrelief.org/",
  },
  {
    id: 12,
    name: "WhiteCane Academy",
    category: "blind",
    icon: "🎧",
    skills: ["TalkBack", "NVDA", "JAWS", "Microsoft Word"],
    description:
      "Specialist tutorials and learning resources for accessible computers and mobile devices.",
    type: "Free Learning Resource",
    link: "https://www.youtube.com/",
  },
  {
    id: 13,
    name: "Tech Assistant for Blind",
    category: "blind",
    icon: "💻",
    skills: ["Computer Basics", "Screen Readers", "Python", "Technology"],
    description:
      "Technology tutorials covering computers, screen readers and accessible software.",
    type: "Learning Resource",
    link: "https://www.techassistantforblind.com/",
  },
  {
    id: 14,
    name: "NAB Delhi Online",
    category: "blind",
    icon: "🎥",
    skills: ["NVDA", "TalkBack", "Excel", "Google Docs"],
    description:
      "Practical video tutorials on screen readers, productivity software and accessible technology.",
    type: "Video Learning Resource",
    link: "https://www.youtube.com/",
  },

  // NONSPEAKING / AAC
  {
    id: 15,
    name: "Jellow AAC",
    category: "nonspeaking",
    icon: "💬",
    skills: ["Picture Communication", "Symbols", "Sentence Building", "AAC"],
    description:
      "Picture-based communication tools with symbols, multiple languages and switch-access support.",
    type: "AAC Learning Resource",
    link: "https://www.jellow.org/",
  },
  {
    id: 16,
    name: "Roshni AAC Centre – IICP",
    category: "nonspeaking",
    icon: "🌟",
    skills: ["AAC", "Assistive Technology", "Picture Communication"],
    description:
      "Personalised low-tech and high-tech communication solutions and training for users and families.",
    type: "AAC Support & Learning",
    link: "https://www.iicpindia.org/",
  },
  {
    id: 17,
    name: "NISH – AAC Intervention Unit",
    category: "nonspeaking",
    icon: "🗣️",
    skills: ["AAC", "Literacy", "Symbols", "Assistive Communication"],
    description:
      "Communication and literacy development using text, pictures, gestures and assistive technology.",
    type: "AAC Support & Learning",
    link: "https://www.nish.ac.in/",
  },
  {
    id: 18,
    name: "India Autism Center",
    category: "nonspeaking",
    icon: "📺",
    skills: ["AAC", "Communication", "Assistive Technology"],
    description:
      "Introductory learning resources explaining how AAC can support nonspeaking people.",
    type: "Video Learning Resource",
    link: "https://indiaautismcenter.org/",
  },
  {
    id: 19,
    name: "ISAAC India",
    category: "nonspeaking",
    icon: "🧩",
    skills: ["AAC", "Communication Boards", "Symbols", "Gestures"],
    description:
      "Resources about alternative and augmentative communication methods and communication support.",
    type: "AAC Learning Resource",
    link: "https://www.isaac-online.org/",
  },
];

const categories = [
  { id: "all", label: "All Courses", icon: "🌍" },
  { id: "deaf", label: "Deaf & Hard of Hearing", icon: "🤟" },
  { id: "blind", label: "Blind & Low Vision", icon: "👁️" },
  { id: "nonspeaking", label: "Nonspeaking / AAC", icon: "💬" },
];

function Courses() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filteredCourses = courses.filter((item) => {
    const matchesCategory =
      activeCategory === "all" ||
      item.category === activeCategory;

    const searchText = search.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(searchText) ||
      item.description.toLowerCase().includes(searchText) ||
      item.skills.some((skill) =>
        skill.toLowerCase().includes(searchText)
      );

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="courses-page">

      {/* HEADER */}
      <section className="courses-hero">
        <span className="courses-tag">
          LEARN • GROW • ACHIEVE
        </span>

        <h1>
          Learning Without <span>Limits.</span>
        </h1>

        <p>
          Discover accessible courses, skill development programmes
          and learning resources from organisations across India.
          Find opportunities that match your interests.
        </p>

        <div className="courses-stats">
          <div>
            <strong>19+</strong>
            <span>Learning Resources</span>
          </div>

          <div>
            <strong>3</strong>
            <span>Learner Categories</span>
          </div>

          <div>
            <strong>India</strong>
            <span>Learning Opportunities</span>
          </div>
        </div>
      </section>

      {/* COURSE EXPLORER */}
      <section className="courses-explorer">

        <div className="courses-section-heading">
          <span className="section-tag">EXPLORE AND LEARN</span>
          <h2>Find your learning path</h2>
          <p>
            Explore courses by institution, skill or learning area.
          </p>
        </div>

        {/* SEARCH */}
        <div className="courses-search">
          <span>🔍</span>

          <input
            type="search"
            placeholder="Search courses, skills or organisations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search courses, skills or organisations"
          />
        </div>

        {/* CATEGORY FILTERS */}
        <div className="courses-filters">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`courses-filter ${
                activeCategory === category.id ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category.id)}
              aria-pressed={activeCategory === category.id}
            >
              <span>{category.icon}</span>
              {category.label}
            </button>
          ))}
        </div>

        {/* RESULTS */}
        <div className="courses-results-heading">
          <h3>
            {categories.find(
              (category) => category.id === activeCategory
            )?.label}
          </h3>

          <span>{filteredCourses.length} results</span>
        </div>

        {/* COURSE CARDS */}
        <div className="courses-grid">

          {filteredCourses.map((item) => (

            <article
              className="courses-card"
              key={item.id}
              data-read-aloud={`${item.name}. ${item.type}. ${item.description}. Skills offered: ${item.skills.join(", ")}.`}
            >

              <div className="courses-card-top">

                <div className={`courses-icon ${item.category}`}>
                  {item.icon}
                </div>

                <span className="courses-type">
                  {item.type}
                </span>

              </div>

              <h3>{item.name}</h3>

              <p className="courses-description">
                {item.description}
              </p>

              <div className="courses-skills">
                {item.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="courses-link"
                aria-label={`Explore ${item.name}, opens in a new tab`}
              >
                Explore Course / Resource
                <span aria-hidden="true"> ↗</span>
              </a>

            </article>

          ))}

        </div>

        {/* EMPTY STATE */}
        {filteredCourses.length === 0 && (
          <div className="courses-empty">
            <span>🔎</span>
            <h3>No courses found</h3>

            <p>
              Try another search term or select a different category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

      </section>

      {/* NOTE */}
      <section className="courses-note">
        <span>💜</span>

        <div>
          <h3>Every learner deserves an opportunity.</h3>

          <p>
            Course availability, admission requirements, age criteria,
            fees and eligibility may vary. Please check the
            organisation's official website before applying.
            AAC resources provide communication support and are
            not necessarily vocational courses.
          </p>
        </div>
      </section>

    </main>
  );
}

export default Courses;