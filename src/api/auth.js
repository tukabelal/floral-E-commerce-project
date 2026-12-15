import { request } from "./client";

export function login(email, password) {
  return request("POST", "/auth/login", { email, password });
}

export function signup(name, email, password) {
  return request("POST", "/auth/signup", { name, email, password });
}

export function me() {
  return request("GET", "/auth/me");
}

export function deleteAccount() {
  return request("DELETE", "/auth/account");
}
