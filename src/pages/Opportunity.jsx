import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

const sections = [
  { id: "jobs", label: "Jobs & Careers", icon: "💼" },
  { id: "ngo", label: "NGO Connect & Volunteering", icon: "🤝" },
  { id: "schemes", label: "Government Schemes", icon: "🎓" },
];

const opportunities = [
  // JOBS & CAREERS
  {
    id: 1,
    section: "jobs",
    name: "EnAble India",
    type: "Employment & Skill Development",
    description:
      "Supports people with visual and hearing disabilities through skill development, career guidance and employment opportunities.",
    supports: ["Blind", "Deaf", "Multiple Disabilities"],
    link: "https://www.enableindia.org/",
  },
  {
    id: 2,
    section: "jobs",
    name: "SwarajAbility",
    type: "Inclusive Job Platform",
    description:
      "Connects persons with disabilities to inclusive employers, job opportunities, career advice and livelihood support.",
    supports: ["Multiple Disabilities"],
    link: "https://www.swarajability.org/",
  },
  {
    id: 3,
    section: "jobs",
    name: "Youth4Jobs",
    type: "Vocational Training & Employment",
    description:
      "Provides vocational training, career development and employment support for young people with disabilities.",
    supports: ["Multiple Disabilities"],
    link: "https://youth4jobs.org/",
  },
  {
    id: 4,
    section: "jobs",
    name: "National Association for the Blind",
    type: "Employment Assistance",
    description:
      "Offers education, computer training, vocational development and employment-related support for visually impaired individuals.",
    supports: ["Blind", "Low Vision"],
    link: "https://nabindia.org.in/",
  },
  {
    id: 5,
    section: "jobs",
    name: "Eyeway",
    type: "Career Guidance",
    description:
      "Provides information, counselling and guidance to help blind and low-vision individuals explore education and employment options.",
    supports: ["Blind", "Low Vision"],
    link: "https://www.eyeway.org/",
  },
  {
    id: 6,
    section: "jobs",
    name: "National Career Service",
    type: "Government Job Portal",
    description:
      "A government platform for discovering jobs, internships, career guidance, job fairs and employment services.",
    supports: ["All Job Seekers"],
    link: "https://www.ncs.gov.in/",
  },
  {
    id: 7,
    section: "jobs",
    name: "RozgarSarathi",
    type: "Job Matching & Placement",
    description:
      "A platform included in our research for job matching and placement support for persons with disabilities.",
    supports: ["Multiple Disabilities"],
    link: "https://www.google.com/search?q=RozgarSarathi+official",
  },
  {
    id: 8,
    section: "jobs",
    name: "Sense International India",
    type: "Deafblind Employment Support",
    description:
      "Works to improve opportunities and inclusion for deafblind people through support, training and livelihood initiatives.",
    supports: ["Deafblind"],
    link: "https://senseintindia.org/",
  },

  // NGO CONNECT & VOLUNTEERING
  {
    id: 9,
    section: "ngo",
    name: "Vision-Aid India",
    type: "NGO & Community Support",
    description:
      "Supports people with visual impairments through education, assistive technology, training and independence programmes.",
    supports: ["Blind", "Low Vision"],
    link: "https://visionaid.org/",
  },
  {
    id: 10,
    section: "ngo",
    name: "National Association for the Blind",
    type: "NGO & Community Support",
    description:
      "Works towards education, rehabilitation, vocational training and inclusion of people with visual disabilities.",
    supports: ["Blind", "Low Vision"],
    link: "https://nabindia.org.in/",
  },
  {
    id: 11,
    section: "ngo",
    name: "Blind Relief Association",
    type: "Education & Rehabilitation",
    description:
      "Provides educational and vocational support to people with visual impairments.",
    supports: ["Blind", "Low Vision"],
    link: "https://blindrelief.org/",
  },
  {
    id: 12,
    section: "ngo",
    name: "National Association of the Deaf",
    type: "Deaf Community & Advocacy",
    description:
      "Promotes the rights, representation, Indian Sign Language and inclusion of Deaf and hard-of-hearing people.",
    supports: ["Deaf", "Hard of Hearing"],
    link: "https://www.nadindia.org/",
  },
  {
    id: 13,
    section: "ngo",
    name: "Deaf Enabled Foundation",
    type: "Education & Community Support",
    description:
      "A Deaf-led organisation supporting sign-language learning, education, vocational training and empowerment.",
    supports: ["Deaf", "Hard of Hearing"],
    link: "https://def.org.in/",
  },
  {
    id: 14,
    section: "ngo",
    name: "Sense International India",
    type: "Deafblind Support",
    description:
      "Works with deafblind people and their families through communication, education, rehabilitation and livelihood support.",
    supports: ["Deafblind"],
    link: "https://senseintindia.org/",
  },
  {
    id: 15,
    section: "ngo",
    name: "Anand Service Society",
    type: "Community & Employment Support",
    description:
      "Supports Deaf individuals through education, counselling, advocacy, community engagement and employment assistance.",
    supports: ["Deaf", "Speech Disabilities"],
    link: "https://anandservicesociety.org/",
  },
  {
    id: 16,
    section: "ngo",
    name: "AYJNISHD",
    type: "Rehabilitation & Support",
    description:
      "A national institute providing education, rehabilitation and support services related to hearing and speech disabilities.",
    supports: ["Deaf", "Hard of Hearing", "Speech Disabilities"],
    link: "https://ayjnishd.nic.in/",
  },

  // GOVERNMENT SCHEMES & FELLOWSHIPS
  {
    id: 17,
    section: "schemes",
    name: "Pre-Matric Scholarship",
    type: "Central Government Scholarship",
    description:
      "Financial assistance for eligible students with benchmark disabilities studying in Classes 9 and 10.",
    supports: ["Blind", "Deaf", "Other Eligible Disabilities"],
    link: "https://depwd.gov.in/en/scholership-schemes-pre-matric/",
  },
  {
    id: 18,
    section: "schemes",
    name: "Post-Matric Scholarship",
    type: "Central Government Scholarship",
    description:
      "Scholarship support for eligible students with disabilities studying in Class 11 onwards, including higher education.",
    supports: ["Blind", "Deaf", "Other Eligible Disabilities"],
    link: "https://depwd.gov.in/en/scholarship-post-matric/",
  },
  {
    id: 19,
    section: "schemes",
    name: "Top Class Education Scholarship",
    type: "Higher Education Support",
    description:
      "Financial assistance for eligible students with benchmark disabilities studying in notified higher education institutions.",
    supports: ["Eligible Students with Disabilities"],
    link: "https://depwd.gov.in/en/scholarship-top-class-fellowship/",
  },
  {
    id: 20,
    section: "schemes",
    name: "National Fellowship for PwD",
    type: "Research Fellowship",
    description:
      "Fellowship support for eligible students with disabilities pursuing research studies such as M.Phil. or Ph.D.",
    supports: ["Eligible Students with Disabilities"],
    link: "https://depwd.gov.in/en/national-fellowship-for-pwd-2/",
  },
  {
    id: 21,
    section: "schemes",
    name: "National Overseas Scholarship",
    type: "Higher Education Support",
    description:
      "A government scholarship scheme to check for eligible students with disabilities pursuing higher studies abroad.",
    supports: ["Eligible Students with Disabilities"],
    link: "https://depwd.gov.in/",
  },
  {
    id: 22,
    section: "schemes",
    name: "Free Coaching Scheme",
    type: "Competitive Exam Support",
    description:
      "Government support for eligible students with disabilities preparing for competitive examinations.",
    supports: ["Eligible Students with Disabilities"],
    link: "https://depwd.gov.in/",
  },
  {
    id: 23,
    section: "schemes",
    name: "Rajasthan Specially Abled Students Scholarship",
    type: "Rajasthan Government Scheme",
    description:
      "Financial assistance for eligible students with disabilities studying in recognised educational institutions in Rajasthan.",
    supports: ["Eligible Students with Disabilities"],
    link: "https://sje.rajasthan.gov.in/",
  },
  {
    id: 24,
    section: "schemes",
    name: "Economic Strength Award for Deaf and Blind Girls",
    type: "Rajasthan Government Scheme",
    description:
      "A Rajasthan school scheme for eligible Deaf and blind girls studying in government schools. Check the current application status and guidelines.",
    supports: ["Deaf Girls", "Blind Girls"],
    link: "https://rajshaladarpan.rajasthan.gov.in/SD2/BSP/Home/ApplyForScheme.aspx",
  },
  {
    id: 25,
    section: "schemes",
    name: "ADIP Scheme",
    type: "Assistive Device Support",
    description:
      "Provides assistance to eligible persons with disabilities for obtaining suitable assistive devices.",
    supports: ["Blind", "Deaf", "Multiple Disabilities"],
    link: "https://depwd.gov.in/",
  },
  {
    id: 26,
    section: "schemes",
    name: "UDID Card",
    type: "Disability Identity & Documentation",
    description:
      "The Unique Disability ID initiative provides a disability identity card and centralised disability records.",
    supports: ["Eligible Persons with Disabilities"],
    link: "https://www.swavlambancard.gov.in/",
  },
  {
    id: 27,
    section: "schemes",
    name: "NHFDC",
    type: "Financial & Livelihood Support",
    description:
      "Provides financial assistance and economic empowerment support through schemes for eligible persons with disabilities.",
    supports: ["Eligible Persons with Disabilities"],
    link: "https://www.nhfdc.nic.in/",
  },
  {
    id: 28,
    section: "schemes",
    name: "National Fund for Persons with Disabilities",
    type: "Education & Financial Support",
    description:
      "Includes a 2024 notification concerning STEM tuition-fee reimbursement for eligible blind and deaf students. Check whether applications are currently open.",
    supports: ["Eligible Blind Students", "Eligible Deaf Students"],
    link: "https://depwd.gov.in/",
  },
];

function Opportunity() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");

  const activeSection = sections.some(
    (section) => section.id === searchParams.get("section")
  )
    ? searchParams.get("section")
    : "jobs";

  useEffect(() => {
    if (!sections.some((section) => section.id === searchParams.get("section"))) {
      setSearchParams({ section: "jobs" }, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const currentSection = sections.find(
    (section) => section.id === activeSection
  );

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) => {
      const text = [
        item.name,
        item.type,
        item.description,
        ...item.supports,
      ]
        .join(" ")
        .toLowerCase();

      return (
        item.section === activeSection &&
        text.includes(search.toLowerCase())
      );
    });
  }, [activeSection, search]);

  const changeSection = (id) => {
    setSearch("");
    setSearchParams({ section: id });
  };

  return (
    <div className="opportunities-page">
      <div className="opportunities-header">
        <div>
          <h1>Opportunities</h1>
          <p>
            Discover opportunities, connect with organisations and explore
            support schemes.
          </p>
        </div>
        <span className="opportunities-header-icon">🌟</span>
      </div>

      <div className="opportunities-layout">
        <aside className="opportunities-sidebar">
          <p className="opportunities-sidebar-title">EXPLORE</p>

          {sections.map((section) => (
            <button
              key={section.id}
              className={`opportunities-sidebar-item ${
                activeSection === section.id ? "active" : ""
              }`}
              onClick={() => changeSection(section.id)}
              aria-pressed={activeSection === section.id}
            >
              <span>{section.icon}</span>
              {section.label}
              <span className="sidebar-arrow">›</span>
            </button>
          ))}
        </aside>

        <main className="opportunities-content">
          <div className="opportunities-section-heading">
            <div>
              <h2>
                {currentSection?.icon} {currentSection?.label}
              </h2>
              <p>
                {activeSection === "jobs" &&
                  "Explore inclusive employment and career opportunities."}
                {activeSection === "ngo" &&
                  "Discover organisations and ways to get involved."}
                {activeSection === "schemes" &&
                  "Explore scholarships, fellowships and government support."}
              </p>
            </div>

            <span className="opportunities-count">
              {filteredOpportunities.length} resources
            </span>
          </div>

          <div className="opportunities-search">
            <span>🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search resources..."
              aria-label="Search opportunities"
            />
            {search && (
              <button onClick={() => setSearch("")}>✕</button>
            )}
          </div>

          {/* JOBS: HORIZONTAL LISTINGS */}
          {activeSection === "jobs" && (
            <div className="opportunity-list">
              {filteredOpportunities.map((item, index) => (
                <article
                  className="opportunity-job-row"
                  key={item.id}
                  data-read-aloud={`${item.name}. ${item.type}. ${item.description}. Supports: ${item.supports.join(", ")}.`}
                >
                  <div className="opportunity-list-icon">
                    💼
                  </div>

                  <div className="opportunity-list-info">
                    <h3>{item.name}</h3>
                    <span className="opportunity-subtitle">
                      {item.type}
                    </span>
                    <p>{item.description}</p>

                    <div className="opportunity-tags">
                      {item.supports.map((support) => (
                        <span key={support}>{support}</span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opportunity-explore"
                    aria-label={`Explore ${item.name}`}
                  >
                    Explore ↗
                  </a>
                </article>
              ))}
            </div>
          )}

          {/* NGO: ORGANISATION DIRECTORY */}
          {activeSection === "ngo" && (
            <div className="opportunity-directory">
              {filteredOpportunities.map((item, index) => (
                <article
                  className="opportunity-ngo-row"
                  key={item.id}
                  data-read-aloud={`${item.name}. ${item.type}. ${item.description}. Supports: ${item.supports.join(", ")}.`}
                >
                  <div className="opportunity-ngo-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="opportunity-ngo-info">
                    <h3>{item.name}</h3>
                    <span>{item.type}</span>
                    <p>{item.description}</p>

                    <div className="opportunity-tags">
                      {item.supports.map((support) => (
                        <span key={support}>{support}</span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opportunity-ngo-link"
                    aria-label={`Connect with ${item.name}`}
                  >
                    Connect ↗
                  </a>
                </article>
              ))}
            </div>
          )}

          {/* GOVERNMENT: EXPANDABLE SCHEME LIST */}
          {activeSection === "schemes" && (
            <div className="opportunity-scheme-list">
              {filteredOpportunities.map((item) => (
                <details
                  className="opportunity-scheme"
                  key={item.id}
                  data-read-aloud={`${item.name}. ${item.type}. ${item.description}. Supports: ${item.supports.join(", ")}.`}
                >
                  <summary>
                    <div className="opportunity-scheme-icon">
                      🎓
                    </div>

                    <div className="opportunity-scheme-heading">
                      <h3>{item.name}</h3>
                      <span>{item.type}</span>
                    </div>

                    <span className="opportunity-scheme-arrow">⌄</span>
                  </summary>

                  <div className="opportunity-scheme-content">
                    <p>{item.description}</p>

                    <div className="opportunity-tags">
                      {item.supports.map((support) => (
                        <span key={support}>{support}</span>
                      ))}
                    </div>

                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="opportunity-explore"
                    >
                      View Official Details ↗
                    </a>
                  </div>
                </details>
              ))}
            </div>
          )}

          {filteredOpportunities.length === 0 && (
            <div className="opportunities-empty">
              <span>🔎</span>
              <h3>No results found</h3>
              <p>Try another search keyword.</p>
              <button onClick={() => setSearch("")}>
                Clear Search
              </button>
            </div>
          )}

          <div className="opportunities-note">
            <span>ℹ️</span>
            <p>
              Eligibility and application dates may change. Always verify
              current details through the official organisation or government
              website.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Opportunity;