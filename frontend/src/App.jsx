
import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api";
const RESOURCE_LINKS = {
  HTML: "https://www.w3schools.com/html/",
  CSS: "https://www.w3schools.com/css/",
  JavaScript: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  React: "https://react.dev/learn",
  "Node.js": "https://nodejs.org/en/learn",
  MongoDB: "https://learn.mongodb.com/",
  "Responsive Design": "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design",
  Accessibility: "https://www.w3.org/WAI/fundamentals/accessibility-intro/",
  Excel: "https://support.microsoft.com/excel",
  SQL: "https://www.w3schools.com/sql/",
  Python: "https://www.python.org/about/gettingstarted/",
  Statistics: "https://www.khanacademy.org/math/statistics-probability",
  "Power BI": "https://learn.microsoft.com/en-us/training/powerplatform/power-bi",
  "Data Visualization": "https://www.tableau.com/learn/articles/data-visualization",
  "Design Principles": "https://www.interaction-design.org/literature/topics/design-principles",
  Figma: "https://help.figma.com/",
  Wireframing: "https://www.figma.com/resource-library/what-is-wireframing/",
  Prototyping: "https://help.figma.com/hc/en-us/categories/360002051613",
  "User Research": "https://www.nngroup.com/articles/which-ux-research-methods/",
};

const careerSkills = {
  "Full Stack Developer": [
    { name: "HTML", level: 90, learned: true },
    { name: "CSS", level: 80, learned: true },
    { name: "JavaScript", level: 65, learned: true },
    { name: "React", level: 0, learned: false },
    { name: "Node.js", level: 0, learned: false },
    { name: "MongoDB", level: 0, learned: false },
  ],
  "Frontend Developer": [
    { name: "HTML", level: 90, learned: true },
    { name: "CSS", level: 80, learned: true },
    { name: "JavaScript", level: 65, learned: true },
    { name: "React", level: 0, learned: false },
    { name: "Responsive Design", level: 0, learned: false },
    { name: "Accessibility", level: 0, learned: false },
  ],
  "Data Analyst": [
    { name: "Excel", level: 80, learned: true },
    { name: "SQL", level: 0, learned: false },
    { name: "Python", level: 0, learned: false },
    { name: "Statistics", level: 0, learned: false },
    { name: "Power BI", level: 0, learned: false },
    { name: "Data Visualization", level: 0, learned: false },
  ],
  "UI/UX Designer": [
    { name: "Design Principles", level: 70, learned: true },
    { name: "Figma", level: 0, learned: false },
    { name: "Wireframing", level: 0, learned: false },
    { name: "Prototyping", level: 0, learned: false },
    { name: "User Research", level: 0, learned: false },
    { name: "Accessibility", level: 0, learned: false },
  ],
};

function App() {
  const [page, setPage] = useState("login");
  const [authMode, setAuthMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [career, setCareer] = useState("Full Stack Developer");
  const [skillOverrides, setSkillOverrides] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    localStorage.getItem("skillspringToken") || ""
  );

  const skills = careerSkills[career].map((skill) => ({
    ...skill,
    learned:
      skillOverrides[`${career}:${skill.name}`] ?? skill.learned,
  }));

  const learnedCount = skills.filter((skill) => skill.learned).length;
  const remainingCount = skills.length - learnedCount;
  const completionPercentage = Math.round(
    (learnedCount / skills.length) * 100
  );
  const nextSkills = skills.filter((skill) => !skill.learned);

  useEffect(() => {
    if (!token) return;

    const loadSkills = async () => {
      try {
        const response = await fetch(`${API}/skills`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
          throw new Error("Could not load skills");
        }

        const data = await response.json();
        const overrides = {};

        data.forEach((item) => {
          overrides[`${item.career}:${item.skillName}`] =
            item.isLearned;
        });

        setSkillOverrides(overrides);
      } catch (error) {
        console.error(error);
        setMessage("Could not load saved skills.");
      }
    };

    loadSkills();
  }, [token]);

  const handleAuth = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const endpoint =
      authMode === "login" ? "/auth/login" : "/auth/register";

    try {
      const response = await fetch(`${API}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      if (!data.token) {
        throw new Error("The server did not return a login token.");
      }

      localStorage.setItem("skillspringToken", data.token);
      setToken(data.token);
      setUser(data.user || { name, email });
      setPage("dashboard");
      setMessage("Welcome to SkillSpring!");
      setPassword("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleSkill = async (skillName) => {
    const key = `${career}:${skillName}`;
    const original = careerSkills[career].find(
      (skill) => skill.name === skillName
    ).learned;

    const current = skillOverrides[key] ?? original;
    const newValue = !current;

    setSkillOverrides((previous) => ({
      ...previous,
      [key]: newValue,
    }));

    setMessage("");

    try {
      const response = await fetch(`${API}/skills`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          career,
          skillName,
          isLearned: newValue,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Could not save skill");
      }

      setMessage("Skill saved successfully!");
    } catch (error) {
      setSkillOverrides((previous) => ({
        ...previous,
        [key]: current,
      }));
      setMessage(error.message);
    }
  };

  const logout = () => {
    localStorage.removeItem("skillspringToken");
    setToken("");
    setUser(null);
    setSkillOverrides({});
    setPage("login");
    setMessage("You have logged out.");
  };

  if (page === "login") {
    return (
      <div className="auth-page">
        <div className="auth-brand">
          <div className="brand-icon">🌱</div>
          <h1>SkillSpring</h1>
          <p>Grow your skills. Build your future.</p>
        </div>

        <form className="auth-card" onSubmit={handleAuth}>
          <p className="eyebrow">WELCOME TO SKILLSPRING</p>
          <h2>{authMode === "login" ? "Welcome back!" : "Create account"}</h2>
          <p className="auth-description">
            {authMode === "login"
              ? "Sign in to continue your learning journey."
              : "Register to start planning your career."}
          </p>

          {authMode === "register" && (
            <label>
              Full name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              minLength={6}
              required
            />
          </label>

          {message && <p className="message">{message}</p>}

          <button className="primary-button" disabled={loading}>
            {loading
              ? "Please wait..."
              : authMode === "login"
                ? "Login"
                : "Create account"}
          </button>

          <p className="switch-auth">
            {authMode === "login"
              ? "Don't have an account?"
              : "Already have an account?"}
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setAuthMode(authMode === "login" ? "register" : "login");
                setMessage("");
              }}
            >
              {authMode === "login" ? "Register" : "Login"}
            </button>
          </p>
        </form>
        <p className="auth-footer">Your career journey starts here.</p>
      </div>
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span>🌱</span>
          <h2>SkillSpring</h2>
        </div>

        <p className="menu-title">WORKSPACE</p>
        <a href="#dashboard" className="menu-item active">▦ Dashboard</a>
        <a href="#skills" className="menu-item">◈ My Skills</a>
        <a href="#roadmap" className="menu-item">◎ Learning Roadmap</a>
        <a href="#resources" className="menu-item">▤ Learning Resources</a>

        <div className="sidebar-bottom">
          <p>Grow your skills.</p>
          <small>Build your future.</small>
          <button className="logout-button" onClick={logout}>
            ↪ Logout
          </button>
        </div>
      </aside>

      <main className="main" id="dashboard">
        <header className="topbar">
          <div>
            <p className="eyebrow">YOUR CAREER COMPANION</p>
            <h1>Dashboard</h1>
          </div>
          <div className="user-info">
            <span>{user?.name || "Learner"}</span>
            <div className="avatar">
              {(user?.name || "L").charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <section className="welcome">
          <div>
            <p>WELCOME BACK 👋</p>
            <h2>Your future starts with one skill.</h2>
            <span>
              Discover your skill gaps and build your learning journey.
            </span>
          </div>
          <div className="plant">🌿</div>
        </section>

        <section className="career-section">
          <label htmlFor="career">Your Career Goal</label>
          <select
            id="career"
            value={career}
            onChange={(event) => setCareer(event.target.value)}
          >
            {Object.keys(careerSkills).map((role) => (
              <option key={role}>{role}</option>
            ))}
          </select>
        </section>

        {message && <p className="message dashboard-message">{message}</p>}

        <section className="stats">
          <div className="stat-card">
            <span>Skills Identified</span>
            <h2>{skills.length}</h2>
            <small>Skills in your career roadmap</small>
          </div>
          <div className="stat-card">
            <span>Skills You Know</span>
            <h2>{learnedCount}</h2>
            <small>Keep building your foundation</small>
          </div>
          <div className="stat-card">
            <span>Skills To Learn</span>
            <h2>{remainingCount}</h2>
            <small>Your next opportunities</small>
          </div>
          <div className="stat-card">
            <span>Completion</span>
            <h2>{completionPercentage}%</h2>
            <small>Your overall learning progress</small>
          </div>
        </section>

        <section className="progress-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR PROGRESS</p>
              <h2>Career Readiness</h2>
            </div>
            <strong>{completionPercentage}%</strong>
          </div>
          <div className="progress-track large">
            <div
              className="progress-fill"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
          <p>{learnedCount} out of {skills.length} skills completed.</p>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR DEVELOPMENT</p>
              <h2>Skill Gap Overview</h2>
            </div>
            <span className="tag">Career skills</span>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <div className="skill-top">
                  <h3>{skill.name}</h3>
                  <span className={skill.learned ? "done" : "pending"}>
                    {skill.learned ? "✓ Learned" : "○ To Learn"}
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${skill.learned ? 100 : skill.level}%` }}
                  />
                </div>
                <p>{skill.learned ? "Completed" : `${skill.level}% proficiency`}</p>
                <label className="skill-toggle">
                  <input
                    type="checkbox"
                    checked={skill.learned}
                    onChange={() => toggleSkill(skill.name)}
                  />
                  I know this skill
                </label>
              </div>
            ))}
          </div>
        </section>

        <section className="roadmap-section" id="roadmap">
          <p className="eyebrow">YOUR NEXT CHAPTER</p>
          <h2>Your Learning Roadmap</h2>
          <p className="section-description">
            Follow these recommended skills to reach your career goal.
          </p>

          {nextSkills.length > 0 ? (
            <div className="roadmap-list">
              {nextSkills.map((skill, index) => (
                <div className="roadmap-item" key={skill.name}>
                  <div className="roadmap-number">{index + 1}</div>
                  <div>
                    <h3>{skill.name}</h3>
                    <p>Recommended skill to learn</p>
                  </div>
                  <a
                    href={RESOURCE_LINKS[skill.name] || "https://www.google.com/"}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Start learning ↗
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <p className="success-note">
              🎉 Congratulations! You have learned all listed skills.
            </p>
          )}
        </section>

        <section className="resources-section" id="resources">
          <p className="eyebrow">KEEP LEARNING</p>
          <h2>Learning Resources</h2>
          <p className="section-description">
            Explore useful learning materials for your selected career.
          </p>

          <div className="resources-grid">
            {skills.map((skill) => (
              <div className="resource-card" key={skill.name}>
                <div className="resource-icon">📘</div>
                <h3>{skill.name}</h3>
                <p>
                  {skill.learned
                    ? "Revise and strengthen your knowledge."
                    : "Explore tutorials and improve your skills."}
                </p>
                <a
                  href={RESOURCE_LINKS[skill.name] || "https://www.google.com/"}
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore resource ↗
                </a>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer">
          <p>© 2026 SkillSpring. Grow your skills, build your future.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
