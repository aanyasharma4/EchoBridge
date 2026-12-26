import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

const skillsList = [
  "Indian Sign Language (ISL)",
  "Braille",
  "AAC and Alternative Communication",
  "Screen Reader Usage",
  "Assistive Technology",
  "Digital Accessibility",
  "Computer Literacy",
  "Microsoft Office",
  "Digital Literacy",
  "Communication Skills",
  "Resume Building",
  "Interview Preparation",
  "Job Readiness",
  "Vocational Skills",
  "Academic Learning",
  "Independent Living Skills",
  "Career Development",
  "Research Skills",
  "Community Engagement",
  "Advocacy and Awareness",
];

const interestsList = [
  "Learning Indian Sign Language",
  "Learning Braille",
  "Communication and AAC",
  "Technology and Accessibility",
  "Computer Skills",
  "Higher Education",
  "Competitive Exam Preparation",
  "Jobs and Employment",
  "Skill Development",
  "Internships",
  "Government Scholarships",
  "Fellowships",
  "Financial Assistance",
  "Entrepreneurship",
  "Deaf Community",
  "Blind and Low-Vision Community",
  "Deafblind Community",
  "Disability Rights and Advocacy",
  "Volunteering",
  "Peer Learning",
  "Assistive Devices and Resources",
];

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    age_range: "",
    email: "",
    password: "",
    skills: [],
    interests: [],
  });

  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckbox = (e, category) => {
    const value = e.target.value;

    setForm((prev) => ({
      ...prev,
      [category]: e.target.checked
        ? [...prev[category], value]
        : prev[category].filter((item) => item !== value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!form.age_range) {
      setMessage("Please select your age range.");
      return;
    }

    try {
      setSubmitting(true);

      await register(form);

      navigate("/login", {
        state: { registered: true },
      });
    } catch (error) {
      setMessage(
        error.response?.data?.detail || "Registration failed."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">

        <div className="auth-header">
          <span className="section-tag">JOIN ECHOBRIDGE</span>
          <h1>Create Your Account</h1>
          <p>
            Tell us about yourself so we can recommend
            relevant learning and career opportunities.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>

          <div className="auth-field">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              minLength="2"
              maxLength="100"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="age_range">Age Range</label>
            <select
              id="age_range"
              name="age_range"
              value={form.age_range}
              onChange={handleChange}
              required
            >
              <option value="">Select age range</option>
              <option value="13-17">13–17</option>
              <option value="18-24">18–24</option>
              <option value="25-34">25–34</option>
              <option value="35+">35+</option>
            </select>
          </div>

          <div className="auth-field">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Minimum 8 characters"
              minLength="8"
              maxLength="128"
              autoComplete="new-password"
              required
            />
          </div>

          <div>
            <p className="auth-group-title">Your Skills</p>

            <div className="auth-options">
              {skillsList.map((skill) => (
                <label className="auth-option" key={skill}>
                  <input
                    type="checkbox"
                    value={skill}
                    checked={form.skills.includes(skill)}
                    onChange={(e) =>
                      handleCheckbox(e, "skills")
                    }
                  />
                  {skill}
                </label>
              ))}
            </div>
          </div>

          <div>
            <p className="auth-group-title">Your Interests</p>

            <div className="auth-options">
              {interestsList.map((interest) => (
                <label className="auth-option" key={interest}>
                  <input
                    type="checkbox"
                    value={interest}
                    checked={form.interests.includes(interest)}
                    onChange={(e) =>
                      handleCheckbox(e, "interests")
                    }
                  />
                  {interest}
                </label>
              ))}
            </div>
          </div>

          {message && (
            <div className="auth-message" role="alert">
              {message}
            </div>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={submitting}
          >
            {submitting ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <div className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </div>

      </div>
    </div>
  );
}

export default Register;