// src/components/admin/AdminSubscribers.jsx
import React, { useEffect, useState } from "react";
import { api } from "../../api/apiClient";

const AdminSubscribers = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const loadSubscribers = async () => {
    try {
      setLoading(true);
      const data = await api.getSubscribers();
      setSubscribers(data || []);
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to load subscribers.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSubscribers();
  }, []);

  return (
    <div className="admin-section">
      <div className="admin-list admin-list--full">
        <div className="admin-list__header">
          <h2>Newsletter subscribers</h2>
          <div className="admin-list__header-right">
            <button className="btn btn--ghost btn--sm" onClick={loadSubscribers}>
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

        {subscribers.length === 0 && !loading && (
          <p className="admin-list__empty">No subscribers yet.</p>
        )}

        <div className="table">
          <div className="table__head">
            <span>Email</span>
            <span>Subscribed at</span>
          </div>
          <div className="table__body">
            {subscribers.map((s) => (
              <div className="table__row" key={s._id}>
                <span>{s.email}</span>
                <span>
                  {s.createdAt ? new Date(s.createdAt).toLocaleString() : "-"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSubscribers;
