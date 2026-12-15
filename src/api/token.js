// The signed-in session lives in localStorage so a refresh keeps you logged in.
const TOKEN_KEY = "bloom_token";
const DEMO_USER_KEY = "bloom_demo_user";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

// Only used by the demo build, which has no server to remember a session.
export function getDemoUser() {
  try {
    return JSON.parse(localStorage.getItem(DEMO_USER_KEY));
  } catch {
    return null;
  }
}

export function setDemoUser(user) {
  if (user) localStorage.setItem(DEMO_USER_KEY, JSON.stringify(user));
  else localStorage.removeItem(DEMO_USER_KEY);
}
