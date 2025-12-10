// src/components/admin/AdminClients.jsx
import React, { useEffect, useState } from "react";
import { api } from "../../api/apiClient";

const emptyClient = {
  name: "",
  designation: "",
  description: "",
  imageUrl: "",
};

const AdminClients = () => {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState(emptyClient);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const loadClients = async () => {
    try {
      setLoading(true);
      const data = await api.getClients();
      setClients(data || []);
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Failed to load clients." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClients();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!form.name || !form.designation || !form.description) {
      setStatus({ type: "error", message: "All fields except image are required." });
      return;
    }

    try {
      if (editingId) {
        await api.updateClient(editingId, form);
        setStatus({ type: "success", message: "Client updated." });
      } else {
        await api.createClient(form);
        setStatus({ type: "success", message: "Client added." });
      }
      setForm(emptyClient);
      setEditingId(null);
      await loadClients();
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Save failed." });
    }
  };

  const handleEdit = (client) => {
    setEditingId(client._id);
    setForm({
      name: client.name || "",
      designation: client.designation || "",
      description: client.description || "",
      imageUrl: client.imageUrl || "",
    });
    setStatus({ type: "", message: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this client?")) return;
    try {
      await api.deleteClient(id);
      setStatus({ type: "success", message: "Client deleted." });
      await loadClients();
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Delete failed." });
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyClient);
    setStatus({ type: "", message: "" });
  };

  return (
    <div className="admin-section">
      <div className="admin-section__grid">
        {/* Form */}
        <form className="admin-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit client" : "Add new client"}</h2>

          <div className="form-group">
            <label htmlFor="client-name">Client name</label>
            <input
              id="client-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Client name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="client-role">Designation</label>
            <input
              id="client-role"
              name="designation"
              value={form.designation}
              onChange={handleChange}
              placeholder="Ex: CEO, Product Manager"
            />
          </div>

          <div className="form-group">
            <label htmlFor="client-desc">Feedback / description</label>
            <textarea
              id="client-desc"
              name="description"
              rows={3}
              value={form.description}
              onChange={handleChange}
              placeholder="Client feedback or testimonial"
            />
          </div>

          <div className="form-group">
            <label htmlFor="client-image">Image URL</label>
            <input
              id="client-image"
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleChange}
              placeholder="https://..."
            />
          </div>

          {status.message && (
            <p className={`form-status form-status--${status.type}`}>
              {status.message}
            </p>
          )}

          <div className="admin-form__actions">
            <button type="submit" className="btn btn--primary">
              {editingId ? "Update client" : "Add client"}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn--ghost"
                onClick={handleCancelEdit}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* List */}
        <div className="admin-list">
          <div className="admin-list__header">
            <h2>Client list</h2>
            {loading && <span className="admin-list__status">Loading...</span>}
          </div>

          {clients.length === 0 && !loading && (
            <p className="admin-list__empty">No clients yet.</p>
          )}

          <ul className="admin-list__items">
            {clients.map((client) => (
              <li key={client._id} className="admin-item">
                <div className="admin-item__main">
                  <strong>{client.name}</strong>
                  <span className="admin-item__meta">{client.designation}</span>
                  <p>{client.description}</p>
                </div>
                <div className="admin-item__actions">
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => handleEdit(client)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => handleDelete(client._id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminClients;
