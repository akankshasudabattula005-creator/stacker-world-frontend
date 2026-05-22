const USERS_KEY = "stacker_users_v2";
const SESSION_KEY = "stacker_session_v2";
const PROJECTS_KEY = "stacker_projects_v2";

/* ================= USERS ================= */

const seedUsers = [
  {
    username: "admin",
    password: "admin123",
    role: "admin",
    fullName: "Campus Admin",
    email: "admin@stackerworld.edu"
  },
  {
    username: "student",
    password: "student123",
    role: "student",
    fullName: "Demo Student",
    email: "student@stackerworld.edu"
  }
];

/* ================= PROJECTS ================= */

const seedProjects = [

  /* APPROVED */

  {
    id: 1,
    name: "Smart Attendance Vision",
    tech: "Python, OpenCV, Flask",
    category: "AI/ML",
    description: "Face-recognition based classroom attendance system with analytics dashboard.",
    submittedBy: "student",
    status: "approved"
  },

  {
    id: 2,
    name: "Campus Event Recommender",
    tech: "React, Firebase",
    category: "Web App",
    description: "AI recommendation engine for campus events.",
    submittedBy: "student",
    status: "approved"
  },

  {
    id: 3,
    name: "AI Resume Analyzer",
    tech: "Python, NLP",
    category: "AI/ML",
    description: "Resume evaluation platform using NLP.",
    submittedBy: "student",
    status: "approved"
  },

  {
    id: 4,
    name: "Cloud Notes Sync",
    tech: "AWS, Node.js",
    category: "Cloud",
    description: "Cross-device cloud note synchronization.",
    submittedBy: "student",
    status: "approved"
  },

  {
    id: 5,
    name: "Cyber Threat Detector",
    tech: "Python, ML",
    category: "Cybersecurity",
    description: "Network anomaly detection using machine learning.",
    submittedBy: "student",
    status: "approved"
  },

  /* PENDING */

  {
    id: 6,
    name: "AI Study Planner",
    tech: "GPT API, Python",
    category: "AI/ML",
    description: "Personalized study planning assistant.",
    submittedBy: "student",
    status: "pending"
  },

  {
    id: 7,
    name: "IoT Smart Parking",
    tech: "Arduino, IoT",
    category: "IoT",
    description: "Smart parking slot tracking system.",
    submittedBy: "student",
    status: "pending"
  },

  {
    id: 8,
    name: "Campus Bus Tracker",
    tech: "React Native",
    category: "Mobile App",
    description: "Live campus transportation tracking.",
    submittedBy: "student",
    status: "pending"
  },

  /* REJECTED */

  {
    id: 9,
    name: "Static Portfolio Website",
    tech: "HTML, CSS",
    category: "Web App",
    description: "Basic personal portfolio website.",
    submittedBy: "student",
    status: "rejected"
  },

  {
    id: 10,
    name: "Calculator App",
    tech: "JavaScript",
    category: "Other",
    description: "Simple arithmetic calculator.",
    submittedBy: "student",
    status: "rejected"
  },
  {
  id: 11,
  name: "Smart Library Assistant",
  tech: "React, Node.js, MongoDB",
  category: "Web App",
  description: "Helps students search books, check availability, and reserve library resources online.",
  submittedBy: "student",
  status: "approved"
},
{
  id: 12,
  name: "AI Lecture Notes Generator",
  tech: "Python, Whisper API, NLP",
  category: "AI/ML",
  description: "Converts recorded lectures into summarized notes with key points and action items.",
  submittedBy: "student",
  status: "approved"
},
{
  id: 13,
  name: "Campus Lost and Found Portal",
  tech: "HTML, CSS, JavaScript, Firebase",
  category: "Web App",
  description: "Allows students to report lost items and claim found items through a verified portal.",
  submittedBy: "student",
  status: "approved"
},
{
  id: 14,
  name: "Smart Energy Monitor",
  tech: "IoT Sensors, Arduino, Firebase",
  category: "IoT",
  description: "Tracks electricity usage in classrooms and suggests energy-saving actions.",
  submittedBy: "student",
  status: "approved"
},
{
  id: 15,
  name: "AI Interview Prep Assistant",
  tech: "LangChain, OpenAI API, React",
  category: "AI/ML",
  description: "Simulates interview questions and gives feedback on student answers.",
  submittedBy: "student",
  status: "approved"
},
{
  id: 16,
  name: "Student Mental Wellness Tracker",
  tech: "Flutter, Firebase",
  category: "Mobile App",
  description: "Helps students track mood, stress levels, habits, and wellness routines.",
  submittedBy: "student",
  status: "pending"
},
{
  id: 17,
  name: "Blockchain Certificate Verification",
  tech: "Solidity, Ethereum, Web3.js",
  category: "Research",
  description: "Verifies academic certificates using blockchain to reduce fake credentials.",
  submittedBy: "student",
  status: "pending"
},
{
  id: 18,
  name: "Phishing Email Detector",
  tech: "Python, Scikit-learn, NLP",
  category: "Cybersecurity",
  description: "Detects phishing emails using machine learning and text classification.",
  submittedBy: "student",
  status: "pending"
},
{
  id: 19,
  name: "Campus Complaint Management System",
  tech: "Java, Spring Boot, MySQL",
  category: "Web App",
  description: "Students can raise complaints and track resolution status from departments.",
  submittedBy: "student",
  status: "pending"
},
{
  id: 20,
  name: "DevOps Deployment Pipeline",
  tech: "Docker, Jenkins, Kubernetes",
  category: "Cloud",
  description: "Automates testing and deployment for student web applications.",
  submittedBy: "student",
  status: "approved"
},
{
  id: 21,
  name: "Basic To-Do List App",
  tech: "HTML, CSS, JavaScript",
  category: "Web App",
  description: "Simple task management app without authentication or database support.",
  submittedBy: "student",
  status: "rejected"
},
{
  id: 22,
  name: "Duplicate Attendance App",
  tech: "Python, OpenCV",
  category: "AI/ML",
  description: "Project was too similar to an already approved attendance system.",
  submittedBy: "student",
  status: "rejected"
},
{
  id: 23,
  name: "Unverified Crypto Trading Bot",
  tech: "Python, Binance API",
  category: "Other",
  description: "Rejected due to unclear risk handling and lack of ethical review.",
  submittedBy: "student",
  status: "rejected"
}
];

/* ================= STORAGE ================= */

function seedData() {

  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify(seedUsers));
  }

  if (!localStorage.getItem(PROJECTS_KEY)) {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(seedProjects));
  }
}

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getProjects() {
  return JSON.parse(localStorage.getItem(PROJECTS_KEY)) || [];
}

function saveProjects(projects) {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

/* ================= SESSION ================= */

function getCurrentUser() {
  return JSON.parse(localStorage.getItem(SESSION_KEY));
}

function setCurrentUser(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function clearCurrentUser() {
  localStorage.removeItem(SESSION_KEY);
}

/* ================= NAVIGATION ================= */

function goTo(page) {
  window.location.href = page;
}
function updateHomeStats() {
  const el = document.getElementById("approvedCountHome");
  const el2 = document.getElementById("careerPathCountHome");

  seedData();

  if (el) {
    const projects = JSON.parse(localStorage.getItem("stacker_projects_v2")) || [];
    el.textContent = projects.filter(p => p.status === "approved").length;
  }

  if (el2) el2.textContent = 5;  // 🔥 ADD THIS LINE
}
/* ================= OVERLAY ================= */

function showLockMessage(message) {

  let toast = document.getElementById("loginToast");

  if (!toast) {

    toast = document.createElement("div");
    toast.id = "loginToast";

    toast.innerHTML = `
      <div class="toast-title">Login Required</div>
      <div class="toast-text">${message}</div>
    `;

    document.body.appendChild(toast);
  }

  toast.classList.add("show");

  const overlay = document.getElementById("overlayBlur");

  if (overlay) {
    overlay.classList.remove("hidden");
  }

  document.body.classList.add("lock-ui");
}

function clearLockUI() {

  const toast = document.getElementById("loginToast");

  if (toast) {
    toast.classList.remove("show");
  }

  const overlay = document.getElementById("overlayBlur");

  if (overlay) {
    overlay.classList.add("hidden");
  }

  document.body.classList.remove("lock-ui");
}

/* ================= NAVBAR ================= */

function updateNavbar() {

  const user = getCurrentUser();

  const authLink = document.getElementById("authNavLink");

  if (!authLink) return;

  if (user) {

    authLink.textContent = "Logout";

    authLink.href = "#";

    authLink.onclick = function (e) {
      e.preventDefault();
      logout();
    };

  } else {

    authLink.textContent = "Login";

    authLink.href = "login.html";
  }
}

/* ================= LOGIN ================= */

function loginUser() {

  const username = document.getElementById("loginUsername")?.value.trim();

  const password = document.getElementById("loginPassword")?.value.trim();

  const users = getUsers();

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    alert("Invalid credentials");
    return;
  }

  setCurrentUser(user);

  if (user.role === "admin") {
    goTo("admin.html");
  } else {
    goTo("dashboard.html");
  }
}

function signupUser() {

  const fullName = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const username = document.getElementById("signupUsername").value;
  const password = document.getElementById("signupPassword").value;

  const users = getUsers();

  const exists = users.find(
    u => u.username === username || u.email === email
  );

  if (exists) {
    alert("User already exists");
    return;
  }

  users.push({
    username,
    password,
    role: "student",
    fullName,
    email
  });

  saveUsers(users);

  alert("Account created successfully");

  switchAuthTab("login");
}

function resetPassword() {

  const username = document.getElementById("resetUsername").value;

  const password = document.getElementById("resetPassword").value;

  const users = getUsers();

  const userIndex = users.findIndex(
    u => u.username === username
  );

  if (userIndex === -1) {
    alert("User not found");
    return;
  }

  users[userIndex].password = password;

  saveUsers(users);

  alert("Password updated successfully");

  switchAuthTab("login");
}

function logout() {

  clearCurrentUser();

  goTo("index.html");
}

/* ================= AUTH TABS ================= */

function switchAuthTab(tab) {

  document.querySelectorAll(".auth-tab").forEach(btn => {
    btn.classList.remove("active");
  });

  document.querySelectorAll(".auth-form").forEach(form => {
    form.classList.remove("active");
  });

  if (tab === "login") {
    document.getElementById("loginTabBtn").classList.add("active");
    document.getElementById("loginFormWrap").classList.add("active");
  }

  if (tab === "signup") {
    document.getElementById("signupTabBtn").classList.add("active");
    document.getElementById("signupFormWrap").classList.add("active");
  }

  if (tab === "reset") {
    document.getElementById("resetTabBtn").classList.add("active");
    document.getElementById("resetFormWrap").classList.add("active");
  }
}

/* ================= ACCESS ================= */

function requireLogin() {

  const user = getCurrentUser();

  if (!user) {

    showLockMessage("Please login first to continue.");

    return false;
  }

  return true;
}

function requireAdmin() {

  const user = getCurrentUser();

  if (!user || user.role !== "admin") {

    showLockMessage("Admin access required.");

    return false;
  }

  return true;
}

function goToDashboard(e) {

  e.preventDefault();

  const user = getCurrentUser();

  if (!user) {

    showLockMessage(
      "Please login first to access Dashboard."
    );

    return;
  }

  goTo("dashboard.html");
}

/* ================= SUBMIT ================= */

function submitProject() {

  if (!requireLogin()) return;

  const user = getCurrentUser();

  const projects = getProjects();

  const newProject = {

    id: Date.now(),

    name: document.getElementById("pname").value,

    category: document.getElementById("category").value,

    tech: document.getElementById("tech").value,

    teamMembers: document.getElementById("teamMembers").value,

    mentor: document.getElementById("mentor").value,

    github: document.getElementById("githubLink").value,

    demo: document.getElementById("demoLink").value,

    description: document.getElementById("description").value,

    submittedBy: user.username,

    status: "pending"
  };

  projects.push(newProject);

  saveProjects(projects);

  alert("Project submitted successfully");
}

/* ================= GALLERY ================= */

function loadProjects() {

  const container = document.getElementById("projectList");

  if (!container) return;

  const filter =
    document.getElementById("galleryFilter")?.value || "All";

  const projects = getProjects();

  const filtered = filter === "All"
    ? projects.filter(p => p.status === "approved")
    : projects.filter(
        p => p.category === filter && p.status === "approved"
      );

  if (!filtered.length) {

    container.innerHTML = `
      <div class="card">
        <h3>No Projects Found</h3>
      </div>
    `;

    return;
  }

  container.innerHTML = filtered.map(project => `

    <div class="card project-card">

      <div class="project-meta">

        <span class="badge category">
          ${project.category}
        </span>

        <span class="badge approved">
          Approved
        </span>

      </div>

      <h3>${project.name}</h3>

      <p>
        <strong>Tech:</strong>
        ${project.tech}
      </p>

      <p>${project.description}</p>

    </div>

  `).join("");
}

/* ================= DASHBOARD ================= */

function loadDashboard() {

  const title = document.getElementById("welcomeUser");

  if (!title) return;

  if (!requireLogin()) return;

  const user = getCurrentUser();

  title.textContent =
    `Welcome ${user.fullName || user.username}`;

  const projects = getProjects().filter(
    p => p.submittedBy === user.username
  );

  document.getElementById("userProjectsCount").textContent =
    projects.length;

  document.getElementById("userApprovedCount").textContent =
    projects.filter(p => p.status === "approved").length;

  document.getElementById("userPendingCount").textContent =
    projects.filter(p => p.status === "pending").length;

  const list = document.getElementById("userProjectList");

  if (!list) return;

  list.innerHTML = projects.map(project => `

    <div class="card project-card">

      <div class="project-meta">

        <span class="badge category">
          ${project.category}
        </span>

        <span class="badge ${project.status}">
          ${project.status}
        </span>

      </div>

      <h3>${project.name}</h3>

      <p>${project.description}</p>

    </div>

  `).join("");

  const adminCard =
    document.getElementById("adminDashboardCard");

  if (adminCard && user.role === "admin") {
    adminCard.style.display = "block";
  }
}

/* ================= ADMIN ================= */

function loadAdmin() {

  const container = document.getElementById("adminList");

  if (!container) return;

  if (!requireAdmin()) return;

  const projects = getProjects();

  document.getElementById("adminTotalCount").textContent =
    projects.length;

  document.getElementById("adminPendingCount").textContent =
    projects.filter(p => p.status === "pending").length;

  document.getElementById("adminApprovedCount").textContent =
    projects.filter(p => p.status === "approved").length;

  document.getElementById("adminRejectedCount").textContent =
    projects.filter(p => p.status === "rejected").length;

  container.innerHTML = projects.map(project => `

    <div class="card project-card">

      <div class="project-meta">

        <span class="badge category">
          ${project.category}
        </span>

        <span class="badge ${project.status}">
          ${project.status}
        </span>

      </div>

      <h3>${project.name}</h3>

      <p>${project.description}</p>

      <div class="card-actions">

        <button class="small-btn approve-btn"
          onclick="updateProjectStatus(${project.id}, 'approved')">

          Approve

        </button>

        <button class="small-btn reject-btn"
          onclick="updateProjectStatus(${project.id}, 'rejected')">

          Reject

        </button>

      </div>

    </div>

  `).join("");
}

function updateProjectStatus(id, status) {

  const projects = getProjects();

  const index = projects.findIndex(
    p => p.id === id
  );

  if (index === -1) return;

  projects[index].status = status;

  saveProjects(projects);

  loadAdmin();
}

/* ================= ROADMAP ================= */

function generateRoadmap() {

  const path = document.getElementById("careerPath").value;
  const level = document.getElementById("difficulty").value || "Beginner";
  const output = document.getElementById("output");

  if (!path) {
    output.innerHTML = `
      <div class="roadmap-box">
        <h3>Please select a career path</h3>
        <p>Choose one path to generate a complete roadmap.</p>
      </div>
    `;
    return;
  }

  const roadmapData = {
    fullstack: {
      title: "Full Stack Development Roadmap",
      summary: "Best for students who want to build complete web applications from frontend to backend.",
      skills: ["HTML, CSS, JavaScript", "React.js", "Node.js & Express", "MongoDB / SQL", "Authentication", "REST APIs", "Deployment"],
      phase1: ["Learn HTML, CSS, JavaScript basics", "Build responsive web pages", "Practice DOM manipulation"],
      phase2: ["Learn React components, props, state", "Build forms and reusable UI components", "Consume APIs"],
      phase3: ["Learn Node.js, Express, MongoDB", "Build login/signup system", "Create full-stack CRUD apps"],
      projects: ["Student portal", "Campus project gallery", "Food ordering app", "Resume builder"],
      roles: ["Frontend Developer", "Backend Developer", "Full Stack Developer", "Product Engineer"]
    },

    aiml: {
      title: "AI & Machine Learning Roadmap",
      summary: "Best for students interested in data, prediction models, NLP, chatbots, and GenAI.",
      skills: ["Python", "NumPy & Pandas", "Statistics", "Scikit-learn", "Machine Learning", "NLP", "LLMs", "Model Deployment"],
      phase1: ["Learn Python basics", "Practice data cleaning", "Understand basic statistics"],
      phase2: ["Learn regression, classification, clustering", "Train ML models", "Evaluate using accuracy, precision, recall"],
      phase3: ["Explore NLP and LLMs", "Build AI chatbots", "Deploy AI models using Flask/FastAPI"],
      projects: ["AI resume analyzer", "Campus chatbot", "Student performance predictor", "Lecture notes summarizer"],
      roles: ["AI Engineer", "ML Engineer", "Data Scientist", "NLP Engineer"]
    },

    mobile: {
      title: "Mobile App Development Roadmap",
      summary: "Best for students who want to build Android/iOS apps with strong UI and real-time features.",
      skills: ["Flutter / React Native", "Dart / JavaScript", "Firebase", "REST APIs", "Mobile UI/UX", "State Management"],
      phase1: ["Learn mobile UI basics", "Build simple screens", "Understand navigation"],
      phase2: ["Use Firebase authentication", "Connect database", "Handle forms and validation"],
      phase3: ["Add APIs, notifications, storage", "Test app usability", "Prepare app for deployment"],
      projects: ["Campus bus tracker", "Mental wellness tracker", "Attendance app", "Lost and found app"],
      roles: ["Mobile Developer", "Flutter Developer", "React Native Developer", "App Developer"]
    },

    cyber: {
      title: "Cybersecurity Roadmap",
      summary: "Best for students interested in networks, ethical hacking, secure systems, and threat detection.",
      skills: ["Networking", "Linux", "Python scripting", "OWASP", "Web Security", "Cryptography basics", "Security Tools"],
      phase1: ["Learn networking basics", "Practice Linux commands", "Understand CIA triad"],
      phase2: ["Learn web vulnerabilities", "Study OWASP Top 10", "Practice safe security labs"],
      phase3: ["Build detection tools", "Learn cloud security basics", "Write professional security reports"],
      projects: ["Phishing email detector", "Password strength checker", "Log monitoring tool", "Threat detection dashboard"],
      roles: ["Security Analyst", "SOC Analyst", "Cybersecurity Engineer", "Penetration Testing Associate"]
    },

    cloud: {
      title: "Cloud & DevOps Roadmap",
      summary: "Best for students who want to manage deployments, automation, cloud infrastructure, and CI/CD.",
      skills: ["Linux", "Git & GitHub", "AWS / Azure", "Docker", "Jenkins", "Kubernetes", "Monitoring", "CI/CD"],
      phase1: ["Learn Linux and Git", "Understand cloud basics", "Deploy simple web apps"],
      phase2: ["Learn Docker containers", "Create CI/CD pipelines", "Use cloud storage and compute services"],
      phase3: ["Learn Kubernetes basics", "Monitor applications", "Automate deployment workflows"],
      projects: ["Dockerized web app", "CI/CD pipeline", "Cloud notes app", "Deployment monitoring dashboard"],
      roles: ["Cloud Engineer", "DevOps Engineer", "Platform Engineer", "Site Reliability Engineer"]
    }
  };

  const data = roadmapData[path];
  

  output.innerHTML = `
    <div class="roadmap-box">
      <h3>${data.title}</h3>
      <p class="roadmap-summary">
        <strong>Level:</strong> ${level}<br>
        ${data.summary}
      </p>

      <div class="roadmap-columns">
        <div class="roadmap-list">
          <h4>Core Skills</h4>
          <ul>
            ${data.skills.map(item => `<li>${item}</li>`).join("")}
          </ul>
        </div>

        <div class="phase-list">
          <h4>Phase 1: Foundation</h4>
          <ul>
            ${data.phase1.map(item => `<li>${item}</li>`).join("")}
          </ul>
        </div>

        <div class="phase-list">
          <h4>Phase 2: Practical Learning</h4>
          <ul>
            ${data.phase2.map(item => `<li>${item}</li>`).join("")}
          </ul>
        </div>

        <div class="phase-list">
          <h4>Phase 3: Portfolio Building</h4>
          <ul>
            ${data.phase3.map(item => `<li>${item}</li>`).join("")}
          </ul>
        </div>

        <div class="roadmap-list">
          <h4>Suggested Projects</h4>
          <ul>
            ${data.projects.map(item => `<li>${item}</li>`).join("")}
          </ul>
        </div>

        <div class="roadmap-list">
          <h4>Career Roles</h4>
          <ul>
            ${data.roles.map(item => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  `;
}

/* ================= INIT ================= */

document.addEventListener("DOMContentLoaded", () => {

  seedData();

  updateNavbar();

  loadProjects();

  loadDashboard();

  loadAdmin();

});