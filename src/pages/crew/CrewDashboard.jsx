// src/pages/crew/CrewDashboard.jsx
import React, { useMemo, useState } from "react";
import { crewList } from "../../data/mockData.js";
import { useToast } from "../../context/ToastContext.jsx";

const buses = [
  { id: "DL1P-1234", type: "AC Low Floor", capacity: 40, status: "Available" },
  { id: "DL1P-1235", type: "Non-AC Standard", capacity: 50, status: "Available" },
  { id: "DL1P-1236", type: "AC Low Floor", capacity: 40, status: "In Service" },
  { id: "DL1P-1237", type: "Electric", capacity: 35, status: "Available" },
  { id: "DL1P-1240", type: "Electric", capacity: 35, status: "Available" }
];

function CrewDashboard() {
  const { showToast } = useToast();

  const [depotFilter, setDepotFilter] = useState("All Depots");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [search, setSearch] = useState("");
  const [assignments, setAssignments] = useState({}); // crewId -> busId

  const depots = useMemo(
    () => ["All Depots", ...Array.from(new Set(crewList.map(c => c.depot)))],
    []
  );

  const filteredCrew = useMemo(
    () =>
      crewList.filter(c => {
        if (
          depotFilter !== "All Depots" &&
          c.depot.toLowerCase() !== depotFilter.toLowerCase()
        )
          return false;
        if (statusFilter === "Rested" && c.restStatus !== "Ready") return false;
        if (statusFilter === "Needs Rest" && c.restStatus !== "On Rest")
          return false;
        if (
          search &&
          !`${c.name} ${c.id}`.toLowerCase().includes(search.toLowerCase())
        )
          return false;
        return true;
      }),
    [depotFilter, statusFilter, search]
  );

  const handleAssign = (crewId, busId) => {
    setAssignments(prev => ({ ...prev, [crewId]: busId }));
    const crew = crewList.find(c => c.id === crewId);
    const bus = buses.find(b => b.id === busId);
    showToast(
      `Duty assigned: ${crew.name} → ${bus.id}. Notification sent via Email/SMS.`,
      "success"
    );
  };

  const getConflictType = crew => {
    if (crew.restStatus === "Exhausted") return "overwork";
    if (crew.restStatus === "On Rest") return "under-rest";
    return null;
  };

  return (
    <div className="page page--crew">
      <section className="page-header">
        <h1>Crew Assignment</h1>
        <p>Manage driver and conductor assignments to buses.</p>
      </section>

      {/* Filter row */}
      <section className="card crew-filters">
        <div className="crew-filters-left">
          <input
            className="input-search"
            placeholder="Search by name or ID..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select
            className="select"
            value={depotFilter}
            onChange={e => setDepotFilter(e.target.value)}
          >
            {depots.map(d => (
              <option key={d}>{d}</option>
            ))}
          </select>
          <select
            className="select"
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
          >
            <option>All Status</option>
            <option>Rested</option>
            <option>Needs Rest</option>
          </select>
          <button
            className="btn-secondary"
            type="button"
            onClick={() => {
              setDepotFilter("All Depots");
              setStatusFilter("All Status");
              setSearch("");
            }}
          >
            Clear Filters
          </button>
        </div>
        <div className="crew-filters-right">
          <button
            className="btn-primary"
            type="button"
            onClick={() => {
              // simple "auto-assign": assign each ready crew to first available bus
              const nextAssignments = {};
              let idx = 0;
              const availableBuses = buses.filter(
                b => b.status === "Available"
              );
              filteredCrew.forEach(c => {
                if (c.restStatus === "Ready" && availableBuses[idx]) {
                  nextAssignments[c.id] = availableBuses[idx].id;
                  idx = (idx + 1) % availableBuses.length;
                }
              });
              setAssignments(nextAssignments);
              showToast(
                "Duty Assigned Successfully. Notification sent to crew via Email/SMS.",
                "success"
              );
            }}
          >
            Auto-Assign
          </button>
        </div>
      </section>

      {/* Main two-column layout */}
      <section className="crew-layout">
        {/* Crew table */}
        <div className="crew-panel">
          <div className="crew-panel-header">
            <div>
              <div className="crew-panel-title">Crew Members ({crewList.length})</div>
            </div>
          </div>

          <table className="data-table crew-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Qualification</th>
                <th>Hours</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCrew.map(crew => {
                const conflict = getConflictType(crew);
                const selectedBus = assignments[crew.id] || "";
                return (
                  <tr
                    key={crew.id}
                    className={
                      conflict === "overwork"
                        ? "row-conflict-overwork"
                        : conflict === "under-rest"
                        ? "row-conflict-rest"
                        : ""
                    }
                  >
                    <td>{crew.id}</td>
                    <td>{crew.name}</td>
                    <td>{crew.role}</td>
                    <td>{crew.hours}</td>
                    <td>
                      <span
                        className={`pill ${
                          crew.restStatus === "Ready"
                            ? "pill-ready"
                            : crew.restStatus === "On Rest"
                            ? "pill-on-rest"
                            : "pill-exhausted"
                        }`}
                      >
                        {crew.restStatus === "On Rest"
                          ? "Needs Rest"
                          : crew.restStatus}
                      </span>
                    </td>
                    <td>
                      <select
                        className="select select-assign"
                        value={selectedBus}
                        onChange={e => handleAssign(crew.id, e.target.value)}
                      >
                        <option value="">Assign Bus</option>
                        {buses.map(bus => (
                          <option key={bus.id} value={bus.id}>
                            {bus.id} - {bus.type}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Available buses side panel */}
        <aside className="bus-panel">
          <div className="bus-panel-header">
            <div className="crew-panel-title">
              Available Buses ({buses.length})
            </div>
          </div>
          <div className="bus-list">
            {buses.map(bus => (
              <div key={bus.id} className="bus-card">
                <div className="bus-id">{bus.id}</div>
                <div className="bus-type">{bus.type}</div>
                <div className="bus-meta">Capacity: {bus.capacity}</div>
                <span
                  className={
                    bus.status === "Available"
                      ? "pill pill-ready"
                      : "pill pill-exhausted"
                  }
                >
                  {bus.status === "Available" ? "Available" : "In Service"}
                </span>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </div>
  );
}

export default CrewDashboard;
