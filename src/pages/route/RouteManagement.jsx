// src/pages/route/RouteManagement.jsx
import React, { useMemo, useState } from "react";
import { routes as initialRoutes } from "../../data/mockData.js";
import RouteMap from "../../components/RouteMap.jsx";

const emptyForm = {
  name: "",
  desc: "",
  stops: "",
  distance: "",
  duration: "",
  zone: "Central Delhi",
  status: "Draft"
};

function RouteManagement() {
  const [routes, setRoutes] = useState(initialRoutes);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);

  const filteredRoutes = useMemo(
    () =>
      routes.filter(r =>
        `${r.name} ${r.desc}`.toLowerCase().includes(search.toLowerCase())
      ),
    [routes, search]
  );

  const handleDelete = id => {
    setRoutes(prev => prev.filter(r => r.id !== id));
  };

  const handleAddRoute = e => {
    e.preventDefault();
    if (!form.name || !form.desc) return;

    const nextId = routes.length ? Math.max(...routes.map(r => r.id)) + 1 : 1;

    setRoutes(prev => [
      ...prev,
      {
        id: nextId,
        name: form.name,
        desc: form.desc,
        stops: Number(form.stops) || 20,
        distance: form.distance || "20 km",
        duration: form.duration || "60 min",
        zone: form.zone,
        status: form.status
      }
    ]);
    setForm(emptyForm);
  };

  return (
    <div className="page">
      <section style={{ marginBottom: 16 }}>
        <h1>Route Management</h1>
        <p style={{ color: "#4b5563" }}>
          GIS-based route planning and management.
        </p>
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "340px minmax(0,1fr)",
          gap: 16
        }}
      >
        {/* LEFT: route list + add form */}
        <div
          className="card"
          style={{ maxHeight: 540, display: "flex", flexDirection: "column" }}
        >
          {/* search + add button */}
          <div style={{ marginBottom: 12 }}>
            <input
              className="input-search"
              placeholder="Search routes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: "100%", marginBottom: 8 }}
            />
            <button
              className="btn-primary"
              style={{
                width: "100%",
                borderRadius: 12,
                background: "#16a34a"
              }}
              onClick={() => {
                const panel = document.getElementById("add-route-panel");
                if (panel) panel.scrollIntoView({ behavior: "smooth" });
              }}
            >
              + Add Route
            </button>
          </div>

          {/* list of routes */}
          <div style={{ overflowY: "auto", flex: 1, paddingRight: 4 }}>
            {filteredRoutes.map(route => (
              <div
                key={route.id}
                className="card"
                style={{
                  marginBottom: 10,
                  padding: 12,
                  borderRadius: 14,
                  background: "#f9fafb"
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{route.name}</div>
                    <div style={{ fontSize: 12, color: "#6b7280" }}>
                      {route.desc}
                    </div>
                  </div>
                  <span
                    className="pill"
                    style={{
                      background:
                        route.status === "Active" ? "#dcfce7" : "#fef9c3",
                      color:
                        route.status === "Active" ? "#166534" : "#92400e",
                      fontSize: 11
                    }}
                  >
                    {route.status}
                  </span>
                </div>
                <div style={{ marginTop: 4, fontSize: 12, color: "#6b7280" }}>
                  {route.stops} stops • {route.distance} • {route.duration}
                </div>
                <div style={{ marginTop: 4, fontSize: 12 }}>{route.zone}</div>
                <button
                  className="btn-link"
                  style={{ marginTop: 4, fontSize: 12 }}
                  onClick={() => handleDelete(route.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

          {/* add route form */}
          <form
            id="add-route-panel"
            onSubmit={handleAddRoute}
            style={{
              marginTop: 8,
              paddingTop: 8,
              borderTop: "1px solid #e5e7eb",
              fontSize: 12
            }}
          >
            <div style={{ fontWeight: 600, marginBottom: 6 }}>Add New Route</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <input
                placeholder="Route Name (e.g., Route 310)"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="input-search"
                style={{ width: "100%" }}
              />
              <input
                placeholder="Start → End (e.g., Red Fort → AIIMS)"
                value={form.desc}
                onChange={e => setForm({ ...form, desc: e.target.value })}
                className="input-search"
                style={{ width: "100%" }}
              />
              <div style={{ display: "flex", gap: 6 }}>
                <input
                  placeholder="Stops"
                  value={form.stops}
                  onChange={e =>
                    setForm({ ...form, stops: e.target.value })
                  }
                  className="input-search"
                  style={{ flex: 1 }}
                />
                <input
                  placeholder="Distance (km)"
                  value={form.distance}
                  onChange={e =>
                    setForm({ ...form, distance: e.target.value })
                  }
                  className="input-search"
                  style={{ flex: 1 }}
                />
                <input
                  placeholder="Duration (min)"
                  value={form.duration}
                  onChange={e =>
                    setForm({ ...form, duration: e.target.value })
                  }
                  className="input-search"
                  style={{ flex: 1 }}
                />
              </div>
              <button
                type="submit"
                className="btn-primary"
                style={{
                  alignSelf: "flex-end",
                  padding: "6px 14px",
                  fontSize: 12
                }}
              >
                Save Route
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT: Map card */}
        <div className="card" style={{ minHeight: 420 }}>
          <h3 style={{ marginTop: 0, marginBottom: 8 }}>
            Interactive Route Map – Delhi
          </h3>
          <RouteMap />
        </div>
      </section>
    </div>
  );
}

export default RouteManagement;
