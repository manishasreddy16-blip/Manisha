
// ======================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// ======================================================

const MY_NAME = "HARMAN";

const MY_BRANCH = "1st Year Engineering Student";

const MY_BIO = "Curious builder exploring web development, AI, and creative tech.";

const THEME_COLOR = "#14b8a6";

const BACKGROUND_COLOR = "#090d16";

const CARD_COLOR = "#111827";

const GITHUB_URL = "https://github.com/yourusername";

const LINKEDIN_URL = "https://linkedin.com/in/yourusername";

const SKILLS = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Git & GitHub",
  "VS Code",
  "REST APIs"
];

const HOBBIES = [
  "🏏 Cricket",
  "♟️ Chess",
  "🎨 Poster Design",
  "🤖 Robotics & Tinkering",
  "🎵 Music"
];

const PROJECTS = [
  "Weather JSON Explorer | Fetched live weather data using JavaScript",
  "AI Study Buddy | Interactive prompt assistant powered by Groq API",
  "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];


// ======================================================
// === DO NOT EDIT BELOW UNLESS YOU KNOW JAVASCRIPT ===
// ======================================================


// Apply theme colors automatically
document.documentElement.style.setProperty("--theme", THEME_COLOR);
document.documentElement.style.setProperty("--background", BACKGROUND_COLOR);
document.documentElement.style.setProperty("--card", CARD_COLOR);


// Website styling
const style = document.createElement("style");

style.textContent = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  scroll-behavior: smooth;
}

:root {
  --theme: #14b8a6;
  --background: #090d16;
  --card: #111827;
}

body {
  font-family: Arial, sans-serif;
  background: var(--background);
  color: #f9fafb;
  line-height: 1.7;
}

a {
  color: inherit;
  text-decoration: none;
}

nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(9,13,22,0.95);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #263244;
  padding: 18px 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 22px;
  font-weight: bold;
  color: var(--theme);
}

.nav-links {
  display: flex;
  gap: 25px;
}

.nav-links a:hover {
  color: var(--theme);
}

section {
  padding: 90px 10%;
  scroll-margin-top: 65px;
}

.hero {
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.badge {
  display: inline-block;
  width: fit-content;
  color: var(--theme);
  border: 1px solid var(--theme);
  border-radius: 30px;
  padding: 6px 16px;
  margin-bottom: 22px;
  font-size: 13px;
}

.hero h1 {
  font-size: clamp(38px, 7vw, 68px);
  line-height: 1.2;
  margin-bottom: 20px;
}

.highlight {
  color: var(--theme);
}

.hero p {
  max-width: 600px;
  color: #aab4c5;
  font-size: 18px;
}

.buttons {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  margin-top: 30px;
}

.btn {
  display: inline-block;
  padding: 12px 22px;
  border: 1px solid var(--theme);
  border-radius: 8px;
  color: var(--theme);
  font-weight: bold;
  cursor: pointer;
  background: transparent;
  transition: 0.3s;
}

.btn.primary {
  background: var(--theme);
  color: #061414;
}

.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 20px #14b8a633;
}

.section-title {
  font-size: 32px;
  margin-bottom: 12px;
}

.section-subtitle {
  color: #9ca3af;
  margin-bottom: 35px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.card {
  background: var(--card);
  border: 1px solid #263244;
  border-radius: 12px;
  padding: 24px;
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-6px);
  border-color: var(--theme);
}

.skill {
  text-align: center;
  color: var(--theme);
  font-weight: bold;
}

.project h3 {
  color: var(--theme);
  margin-bottom: 12px;
}

.project p {
  color: #aab4c5;
}

.hobby {
  text-align: center;
  font-size: 17px;
}

.hobby-input {
  display: flex;
  gap: 10px;
  margin-top: 30px;
  max-width: 500px;
}

.hobby-input input {
  flex: 1;
  min-width: 0;
  padding: 13px;
  background: var(--card);
  border: 1px solid #374151;
  border-radius: 8px;
  color: white;
  outline: none;
}

.hobby-input input:focus {
  border-color: var(--theme);
}

footer {
  text-align: center;
  padding: 35px 15px;
  border-top: 1px solid #263244;
  color: #9ca3af;
}

footer a {
  color: var(--theme);
  margin: 0 10px;
}

@media (max-width: 700px) {
  nav {
    flex-direction: column;
    gap: 12px;
    padding: 15px;
  }

  .nav-links {
    gap: 15px;
    flex-wrap: wrap;
    justify-content: center;
    font-size: 13px;
  }

  section {
    padding: 65px 7%;
  }

  .grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .hobby-input {
    flex-direction: column;
  }
}

@media (max-width: 430px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
`;

document.head.appendChild(style);


// Helper to safely display text
function safeText(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}


// Create website layout
document.body.innerHTML = `

<nav>
  <div class="logo">${safeText(MY_NAME)}</div>

  <div class="nav-links">
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#hobbies">Hobbies</a>
  </div>
</nav>


<section class="hero" id="about">

  <span class="badge">${safeText(MY_BRANCH)}</span>

  <h1>
    Hi, I'm <span class="highlight">${safeText(MY_NAME)}</span>.
    <br>
    Welcome to my space.
  </h1>

  <p>${safeText(MY_BIO)}</p>

  <div class="buttons">
    <a href="#projects" class="btn primary">Explore Projects ↗</a>
    <a href="#hobbies" class="btn">My Interests →</a>
  </div>

</section>


<section id="skills">

  <h2 class="section-title">
    Skills & <span class="highlight">Tools</span>
  </h2>

  <p class="section-subtitle">
    Technologies I'm learning and working with.
  </p>

  <div class="grid" id="skills-grid"></div>

</section>


<section id="projects">

  <h2 class="section-title">
    Featured <span class="highlight">Projects</span>
  </h2>

  <p class="section-subtitle">
    A few things I've built and explored.
  </p>

  <div class="grid" id="projects-grid"></div>

</section>


<section id="hobbies">

  <h2 class="section-title">
    Hobbies & <span class="highlight">Interests</span>
  </h2>

  <p class="section-subtitle">
    Things I enjoy beyond coding.
  </p>

  <div class="grid" id="hobbies-grid"></div>

  <div class="hobby-input">
    <input
      type="text"
      id="new-hobby"
      placeholder="Try adding something... e.g. 🎸 Guitar"
    >

    <button class="btn primary" id="add-hobby">
      + Add Hobby
    </button>
  </div>

</section>


<footer>

  <p>Designed & built by
    <span class="highlight">${safeText(MY_NAME)}</span>
  </p>

  <p style="margin-top:12px">
    <a href="${safeText(GITHUB_URL)}"
       target="_blank"
       rel="noopener noreferrer">GitHub ↗</a>

    <a href="${safeText(LINKEDIN_URL)}"
       target="_blank"
       rel="noopener noreferrer">LinkedIn ↗</a>
  </p>

  <p style="margin-top:15px;font-size:13px">
    © ${new Date().getFullYear()} ${safeText(MY_NAME)}. All rights reserved.
  </p>

</footer>

`;


// Render skills
const skillsGrid = document.getElementById("skills-grid");

SKILLS.forEach(skill => {
  const card = document.createElement("div");
  card.className = "card skill";
  card.textContent = skill;
  skillsGrid.appendChild(card);
});


// Render projects
const projectsGrid = document.getElementById("projects-grid");

PROJECTS.forEach(project => {

  const parts = project.split("|");

  const title = parts[0].trim();
  const description = parts.slice(1).join("|").trim();

  const card = document.createElement("div");
  card.className = "card project";

  const heading = document.createElement("h3");
  heading.textContent = title;

  const paragraph = document.createElement("p");
  paragraph.textContent = description;

  card.append(heading, paragraph);
  projectsGrid.appendChild(card);

});


// Render hobbies
const hobbiesGrid = document.getElementById("hobbies-grid");

function addHobbyCard(hobby) {

  const card = document.createElement("div");

  card.className = "card hobby";
  card.textContent = hobby;

  hobbiesGrid.appendChild(card);

}


// Display original hobbies
HOBBIES.forEach(addHobbyCard);


// Add new hobbies immediately
const hobbyInput = document.getElementById("new-hobby");

const addHobbyButton = document.getElementById("add-hobby");

function addNewHobby() {

  const hobby = hobbyInput.value.trim();

  if (hobby === "") {
    hobbyInput.focus();
    return;
  }

  addHobbyCard(hobby);

  hobbyInput.value = "";
  hobbyInput.focus();

}

addHobbyButton.addEventListener("click", addNewHobby);


// Also allow Enter key
hobbyInput.addEventListener("keydown", function(event) {

  if (event.key === "Enter") {
    addNewHobby();
  }

});
