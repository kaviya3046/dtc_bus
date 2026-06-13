import React, { useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import Chart from "../components/Chart.jsx";
import { crewDutyChart, reportMetrics } from "../data/mockData.js";

function Reports() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [depot, setDepot] = useState("All Depots");
  const [reportType, setReportType] = useState("Crew Duty Summary");
  const reportRef = React.useRef();

  const handleGenerateReport = async () => {
    if (!startDate || !endDate) {
      alert("Please select both start and end dates");
      return;
    }

    // Prepare report data
    const reportData = {
      reportType,
      depot,
      startDate,
      endDate,
      generatedDate: new Date().toLocaleDateString()
    };

    try {
      // Capture the report section
      const canvas = await html2canvas(reportRef.current, {
        backgroundColor: "#ffffff",
        scale: 2
      });

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      const imgWidth = 190;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 10;

      // Add header
      pdf.setFontSize(16);
      pdf.text("Delhi Transport Corporation", 20, 15);
      pdf.setFontSize(11);
      pdf.text("Report", 20, 22);

      // Add filter info
      pdf.setFontSize(9);
      pdf.text(`Report Type: ${reportData.reportType}`, 20, 32);
      pdf.text(`Depot: ${reportData.depot}`, 20, 38);
      pdf.text(`Period: ${reportData.startDate} to ${reportData.endDate}`, 20, 44);
      pdf.text(`Generated: ${reportData.generatedDate}`, 20, 50);

      position = 60;

      // Add the captured image
      const imgData = canvas.toDataURL("image/png");
      pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);

      heightLeft -= 280;
      position = heightLeft - imgHeight;

      // Add additional pages if needed
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
        heightLeft -= 280;
      }

      // Download PDF
      pdf.save(`DTC_Report_${reportData.startDate}_to_${reportData.endDate}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Error generating PDF. Please try again.");
    }
  };

  return (
    <div className="page">
      <h1>Reports &amp; Analytics</h1>
      <p style={{ color: "#4b5563", marginBottom: 20 }}>
        Comprehensive reporting with charts and export capabilities.
      </p>

      <section className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginTop: 0, marginBottom: 16 }}>Report Filters</h3>
        <div className="search-grid">
          <div className="field">
            <label>Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="field">
            <label>End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          <div className="field">
            <label>Depot</label>
            <select value={depot} onChange={(e) => setDepot(e.target.value)}>
              <option>All Depots</option>
              <option>Depot A</option>
              <option>Depot B</option>
              <option>Depot C</option>
            </select>
          </div>
          <div className="field">
            <label>Report Type</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            >
              <option>Crew Duty Summary</option>
              <option>Route Efficiency</option>
              <option>Bus Performance</option>
              <option>Passenger Analytics</option>
            </select>
          </div>
          <div className="field field-button">
            <button className="btn-primary" onClick={handleGenerateReport}>
              Generate Report
            </button>
          </div>
        </div>
      </section>

      {/* Report Content to Export */}
      <div ref={reportRef}>
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0,1fr))",
            gap: 16,
            marginBottom: 24
          }}
        >
          <div className="card">
            <div style={{ fontSize: 12, color: "#6b7280" }}>Total Crew</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>12,450</div>
            <div style={{ fontSize: 12, color: "#16a34a" }}>
              +2.5% from last month
            </div>
          </div>
          <div className="card">
            <div style={{ fontSize: 12, color: "#6b7280" }}>Active Buses</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>5,520</div>
            <div style={{ fontSize: 12, color: "#16a34a" }}>
              +1.8% from last month
            </div>
          </div>
          <div className="card">
            <div style={{ fontSize: 12, color: "#6b7280" }}>
              Route Efficiency
            </div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>89.5%</div>
            <div style={{ fontSize: 12, color: "#ef4444" }}>
              -0.3% from last month
            </div>
          </div>
          <div className="card">
            <div style={{ fontSize: 12, color: "#6b7280" }}>Daily Trips</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>45,280</div>
            <div style={{ fontSize: 12, color: "#16a34a" }}>
              +3.2% from last month
            </div>
          </div>
        </section>

        <section style={{ marginBottom: 24 }}>
          <Chart data={crewDutyChart} />
        </section>

        <section className="card">
          <h3 style={{ marginTop: 0, marginBottom: 12 }}>
            Detailed Report Data
          </h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Metric</th>
                <th>Value</th>
                <th>Change</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reportMetrics.map((row) => (
                <tr key={row.metric}>
                  <td>{row.date}</td>
                  <td>{row.metric}</td>
                  <td>{row.value}</td>
                  <td>{row.change}</td>
                  <td>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

export default Reports;
