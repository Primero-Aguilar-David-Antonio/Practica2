const VALID_USERNAME = 'admin';
const VALID_PASSWORD = '1234';
const SESSION_KEY = 'dwi-login-session';

const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const message = document.getElementById('message');
const dashboard = document.getElementById('dashboard');
const logoutButton = document.getElementById('logoutButton');

function showDashboard(username) {
  loginForm.classList.add('hidden');
  dashboard.classList.remove('hidden');
  dashboard.querySelector('h2').textContent = `Bienvenido, ${username}`;
}

function showLogin() {
  loginForm.classList.remove('hidden');
  dashboard.classList.add('hidden');
}

function setSession(username) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ username }));
}

function getSession() {
  const stored = localStorage.getItem(SESSION_KEY);

  if (!stored) {
    return null;
  }

  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    setSession(username);
    message.textContent = '';
    showDashboard(username);
    return;
  }

  message.textContent = 'Usuario o contraseña incorrectos.';
});

logoutButton.addEventListener('click', () => {
  clearSession();
  usernameInput.value = '';
  passwordInput.value = '';
  showLogin();
  message.textContent = 'Sesión cerrada.';
});

const session = getSession();

if (session?.username) {
  showDashboard(session.username);
} else {
  showLogin();
}