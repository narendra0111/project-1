// src/components/admin/AdminContacts.jsx
import React, { useEffect, useState } from "react";
import { api } from "../../api/apiClient";

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const loadContacts = async () => {
    try {
      setLoading(true);
      const data = await api.getContacts();
      setContacts(data || []);
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Failed to load contacts." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  return (
    <div className="admin-section">
      <div className="admin-list admin-list--full">
        <div className="admin-list__header">
          <h2>Contact form responses</h2>
          <div className="admin-list__header-right">
            <button className="btn btn--ghost btn--sm" onClick={loadContacts}>
              Refresh
            </button>
            {loading && <span className="admin-list__status">Loading...</span>}
          </div>
        </div>

        {status.message && (
          <p className={`form-status form-status--${status.type}`}>
            {status.message}
          </p>
        )}

        {contacts.length === 0 && !loading && (
          <p className="admin-list__empty">No contact responses yet.</p>
        )}

        <div className="table">
          <div className="table__head">
            <span>Full name</span>
            <span>Email</span>
            <span>Mobile</span>
            <span>City</span>
            <span>Created</span>
          </div>
          <div className="table__body">
            {contacts.map((c) => (
              <div className="table__row" key={c._id}>
                <span>{c.fullName}</span>
                <span>{c.email}</span>
                <span>{c.mobile}</span>
                <span>{c.city}</span>
                <span>
                  {c.createdAt ? new Date(c.createdAt).toLocaleString() : "-"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminContacts;
