// src/components/home/ProjectsSection.jsx
import React, { useEffect, useState } from "react";
import { api } from "../../api/apiClient";

const ProjectsSection = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await api.getProjects();
        setProjects(data || []);
      } catch (err) {
        setError(err.message || "Failed to load projects.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section className="section" id="projects">
      <div className="section__header">
        <h2>Our projects</h2>
        <p>Here are some of the recent projects delivered by our team.</p>
      </div>

      {loading && <p className="section__status">Loading projects...</p>}
      {error && <p className="section__status section__status--error">{error}</p>}

      {!loading && !error && (
        <div className="grid grid--3">
          {projects.map((project) => (
            <article className="card project-card" key={project._id}>
              <div className="project-card__image-wrapper">
                {project.imageUrl ? (
                  <img src={project.imageUrl} alt={project.name} />
                ) : (
                  <div className="project-card__placeholder">No image</div>
                )}
              </div>
              <div className="project-card__body">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <button className="btn btn--ghost btn--sm" type="button">
                  Read more
                </button>
              </div>
            </article>
          ))}
          {projects.length === 0 && (
            <p className="section__status">No projects to display yet.</p>
          )}
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
