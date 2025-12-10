// src/api/apiClient.js

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function handleResponse(response) {
  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    const message = errorBody.message || `Request failed with status ${response.status}`;
    throw new Error(message);
  }
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export const api = {
  // ----- Public -----
  async getProjects() {
    const res = await fetch(`${API_BASE_URL}/projects`);
    return handleResponse(res);
  },

  async getClients() {
    const res = await fetch(`${API_BASE_URL}/clients`);
    return handleResponse(res);
  },

  async submitContactForm(payload) {
    const res = await fetch(`${API_BASE_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async subscribeNewsletter(email) {
    const res = await fetch(`${API_BASE_URL}/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    return handleResponse(res);
  },

  // ----- Admin: Projects -----
  async createProject(payload) {
    const res = await fetch(`${API_BASE_URL}/projects`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async updateProject(id, payload) {
    const res = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async deleteProject(id) {
    const res = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },

  // ----- Admin: Clients -----
  async createClient(payload) {
    const res = await fetch(`${API_BASE_URL}/clients`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async updateClient(id, payload) {
    const res = await fetch(`${API_BASE_URL}/clients/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async deleteClient(id) {
    const res = await fetch(`${API_BASE_URL}/clients/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },

  // ----- Admin: Contact & Newsletter -----
  async getContacts() {
    const res = await fetch(`${API_BASE_URL}/contact`);
    return handleResponse(res);
  },

  async getSubscribers() {
    const res = await fetch(`${API_BASE_URL}/newsletter`);
    return handleResponse(res);
  },
};
