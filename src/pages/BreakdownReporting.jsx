import React, { useState } from "react";

function BreakdownReporting() {
  const [form, setForm] = useState({
    busNumber: "",
    routeId: "",
    location: "",
    time: "",
    breakdownType: "",
    description: ""
  });

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const handleGpsClick = () => {
    if (!navigator.geolocation) {
      alert("GPS is not supported in this browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const value = `Lat: ${latitude.toFixed(6)}, Lng: ${longitude.toFixed(6)}`;
        setForm((prev) => ({ ...prev, location: value }));
      },
      () => {
        alert("Unable to fetch location. Please ensure GPS/Location is enabled.");
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.busNumber.trim() || !form.routeId.trim() || !form.breakdownType) {
      alert("Please fill Bus Number, Route ID, and Breakdown Type.");
      return;
    }

    const payload = {
      busNumber: form.busNumber,
      routeId: form.routeId,
      location: form.location,
      time: form.time,
      breakdownType: form.breakdownType,
      description: form.description,
      createdAt: new Date().toISOString()
    };

    try {
      await fetch("http://localhost:4000/breakdowns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      alert("Breakdown report submitted (saved to fake backend).");

      setForm({
        busNumber: "",
        routeId: "",
        location: "",
        time: "",
        breakdownType: "",
        description: ""
      });
    } catch (error) {
      console.error(error);
      alert("Failed to submit breakdown report. Please try again.");
    }
  };

  return (
    <div className="page">
      <section className="card" style={{ maxWidth: 900, margin: "0 auto" }}>
        <h1 style={{ marginTop: 0 }}>Breakdown Reporting System</h1>
        <p style={{ color: "#4b5563" }}>
          Quick incident reporting with GPS integration for immediate assistance.
        </p>

        <div
          style={{
            background: "#fee2e2",
            borderRadius: 12,
            padding: 12,
            marginBottom: 16,
            fontSize: 13
          }}
        >
          <strong>Emergency Contacts</strong>
          <div>Control Room: 011‑2337‑0068 | Maintenance: 011‑2337‑0070</div>
          <div>Emergency: 100 / 112 | DTC Helpline: 1800‑11‑4147</div>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field">
            <label>Bus Number *</label>
            <input
              placeholder="e.g., DL-1PC-5678"
              value={form.busNumber}
              onChange={handleChange("busNumber")}
            />
          </div>

          <div className="field">
            <label>Route ID *</label>
            <input
              placeholder="e.g., 42, 204, 615"
              value={form.routeId}
              onChange={handleChange("routeId")}
            />
          </div>

          <div className="field">
            <label>Current Location</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                style={{ flex: 1 }}
                placeholder="Location will be auto-fetched via GPS"
                value={form.location}
                onChange={handleChange("location")}
              />
              <button
                type="button"
                className="btn-primary"
                onClick={handleGpsClick}
              >
                GPS
              </button>
            </div>
          </div>

          <div className="field">
            <label>Time of Breakdown</label>
            <input
              type="datetime-local"
              value={form.time}
              onChange={handleChange("time")}
            />
          </div>

          <div className="field">
            <label>Breakdown Type *</label>
            <select
              value={form.breakdownType}
              onChange={handleChange("breakdownType")}
            >
              <option value="">Select breakdown type</option>
              <option>Engine Failure</option>
              <option>Tyre Puncture</option>
              <option>Electrical Issue</option>
            </select>
          </div>

          <div className="field">
            <label>Description</label>
            <textarea
              rows={4}
              placeholder="Provide detailed description of the breakdown..."
              style={{
                width: "100%",
                padding: 8,
                borderRadius: 10,
                border: "1px solid #d1d5db"
              }}
              value={form.description}
              onChange={handleChange("description")}
            ></textarea>
          </div>

          <div style={{ marginTop: 16, textAlign: "center" }}>
            <button type="submit" className="btn-primary">
              Submit Breakdown Report
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default BreakdownReporting;
