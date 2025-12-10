// src/pages/AdminPage.jsx
import React, { useState } from "react";
import AdminProjects from "../components/admin/AdminProjects";
import AdminClients from "../components/admin/AdminClients";
import AdminContacts from "../components/admin/AdminContacts";
import AdminSubscribers from "../components/admin/AdminSubscribers";

const TABS = [
  { id: "projects", label: "Projects" },
  { id: "clients", label: "Clients" },
  { id: "contacts", label: "Contact Forms" },
  { id: "subscribers", label: "Subscribers" },
];

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState("projects");

  const renderActiveTab = () => {
    switch (activeTab) {
      case "projects":
        return <AdminProjects />;
      case "clients":
        return <AdminClients />;
      case "contacts":
        return <AdminContacts />;
      case "subscribers":
        return <AdminSubscribers />;
      default:
        return null;
    }
  };

  return (
    <div className="admin">
      <aside className="admin__sidebar">
        <div className="admin__brand">
          Admin Panel
        </div>
        <nav className="admin__nav">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`admin__nav-item ${
                activeTab === tab.id ? "admin__nav-item--active" : ""
              }`}
            >
              {tab.label}
            </button>
          ))}
          <a href="/" className="admin__home-link">
            ↩ Home
          </a>
        </nav>
      </aside>

      <main className="admin__main">
        <header className="admin__header">
          <h1>{TABS.find((t) => t.id === activeTab)?.label}</h1>
          <p>Manage content displayed on the landing page.</p>
        </header>
        <div className="admin__content">{renderActiveTab()}</div>
       
      </main>
    </div>
  );
};

export default AdminPage;
