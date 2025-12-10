// src/components/admin/AdminProjects.jsx
import React, { useEffect, useState } from "react";
import { api } from "../../api/apiClient";

const emptyProject = { name: "", description: "", imageUrl: "" };

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyProject);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await api.getProjects();
      setProjects(data || []);
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Failed to load projects." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!form.name || !form.description) {
      setStatus({ type: "error", message: "Name and description are required." });
      return;
    }

    try {
      if (editingId) {
        await api.updateProject(editingId, form);
        setStatus({ type: "success", message: "Project updated." });
      } else {
        await api.createProject(form);
        setStatus({ type: "success", message: "Project created." });
      }
      setForm(emptyProject);
      setEditingId(null);
      await loadProjects();
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Save failed." });
    }
  };

  const handleEdit = (project) => {
    setEditingId(project._id);
    setForm({
      name: project.name || "",
      description: project.description || "",
      imageUrl: project.imageUrl || "",
    });
    setStatus({ type: "", message: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      await api.deleteProject(id);
      setStatus({ type: "success", message: "Project deleted." });
      await loadProjects();
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Delete failed." });
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyProject);
    setStatus({ type: "", message: "" });
  };

  return (
    <div className="admin-section">
      <div className="admin-section__grid">
        {/* Form */}
        <form className="admin-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit project" : "Add new project"}</h2>

          <div className="form-group">
            <label htmlFor="proj-name">Project name</label>
            <input
              id="proj-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Project title"
            />
          </div>

          <div className="form-group">
            <label htmlFor="proj-desc">Description</label>
            <textarea
              id="proj-desc"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Short project description"
              rows={3}
            />
          </div>

          <div className="form-group">
            <label htmlFor="proj-image">Image URL</label>
            <input
              id="proj-image"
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
              {editingId ? "Update project" : "Create project"}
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
            <h2>Project list</h2>
            {loading && <span className="admin-list__status">Loading...</span>}
          </div>

          {projects.length === 0 && !loading && (
            <p className="admin-list__empty">No projects yet.</p>
          )}

          <ul className="admin-list__items">
            {projects.map((project) => (
              <li key={project._id} className="admin-item">
                <div className="admin-item__main">
                  <strong>{project.name}</strong>
                  <p>{project.description}</p>
                  {project.imageUrl && (
                    <span className="admin-item__meta">
                      Img: {project.imageUrl.slice(0, 40)}…
                    </span>
                  )}
                </div>
                <div className="admin-item__actions">
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => handleEdit(project)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => handleDelete(project._id)}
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

export default AdminProjects;
