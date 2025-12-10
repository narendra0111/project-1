// src/components/home/ClientsSection.jsx
import React, { useEffect, useState } from "react";
import { api } from "../../api/apiClient";

const ClientsSection = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const data = await api.getClients();
        setClients(data || []);
      } catch (err) {
        setError(err.message || "Failed to load clients.");
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  return (
    <section className="section section--muted" id="clients">
      <div className="section__header">
        <h2>Happy clients</h2>
        <p>Real feedback from people who trusted us with their products.</p>
      </div>

      {loading && <p className="section__status">Loading clients...</p>}
      {error && <p className="section__status section__status--error">{error}</p>}

      {!loading && !error && (
        <div className="grid grid--3">
          {clients.map((client) => (
            <article className="card client-card" key={client._id}>
              <div className="client-card__header">
                {client.imageUrl ? (
                  <img src={client.imageUrl} alt={client.name} />
                ) : (
                  <div className="client-card__avatar-placeholder">
                    {client.name?.[0] || "C"}
                  </div>
                )}
                <div>
                  <h3>{client.name}</h3>
                  <span className="client-card__designation">
                    {client.designation}
                  </span>
                </div>
              </div>
              <p className="client-card__description">{client.description}</p>
            </article>
          ))}
          {clients.length === 0 && (
            <p className="section__status">No client feedback yet.</p>
          )}
        </div>
      )}
    </section>
  );
};

export default ClientsSection;
