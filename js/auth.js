const USERS = [
  { username: "admin01",   password: "Admin@123",   role: "admin" },
  { username: "staff01",   password: "Staff@123",   role: "staff" },
  { username: "student01", password: "Student@123", role: "student" },
];

// Works from index.html (root) and pages inside /dashboard
const ROOT = window.location.pathname.includes("/dashboard/") ? "../" : "";

const DASHBOARDS = {
  admin:   ROOT + "dashboard/admin-dashboard.html",
  staff:   ROOT + "dashboard/staff-dashboard.html",
  student: ROOT + "dashboard/student-dashboard.html",
};

function login(username, password) {
  const user = USERS.find(
    (u) => u.username === username && u.password === password
  );
  if (!user) return false;

  sessionStorage.setItem(
    "currentUser",
    JSON.stringify({ username: user.username, role: user.role })
  );
  window.location.href = DASHBOARDS[user.role];
  return true;
}

function getUser() {
  return JSON.parse(sessionStorage.getItem("currentUser"));
}

// Call at the top of every dashboard page
function requireRole(role) {
  const user = getUser();
  if (!user) {
    window.location.replace(ROOT + "index.html");
    return null;
  }
  if (user.role !== role) {
    window.location.replace(DASHBOARDS[user.role]);
    return null;
  }
  return user;
}

function logout() {
  sessionStorage.removeItem("currentUser");
  window.location.href = ROOT + "index.html";
}
