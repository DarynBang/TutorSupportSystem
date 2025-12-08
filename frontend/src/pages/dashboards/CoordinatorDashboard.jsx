import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../auth/AuthContext";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function CoordinatorDashboard() {
  const { user } = useContext(AuthContext);

  const [classes, setClasses] = useState([]);
  const [coverage, setCoverage] = useState({});
  const [expandedRows, setExpandedRows] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;

    async function fetchData() {
      try {
        const classRes = await fetch("http://localhost:8000/coordinator/classes");
        const classData = await classRes.json();

        const covRes = await fetch("http://localhost:8000/coordinator/coverage");
        const covData = await covRes.json();

        setClasses(classData);
        setCoverage(covData);
      } catch (err) {
        console.error("Error fetching coordinator data:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [user]);

  function toggleRow(classId) {
    setExpandedRows((prev) => ({
      ...prev,
      [classId]: !prev[classId],
    }));
  }

  async function completeClass(classId) {
  const confirmAction = window.confirm(
    `Mark ${classId} as Completed? This will also update all student enrollments.`
  );
  if (!confirmAction) return;

  try {
    const res = await fetch(
      `http://localhost:8000/coordinator/classes/${classId}/complete`,
      {
        method: "PATCH"
      }
    );

    if (!res.ok) {
      const err = await res.json();
      alert("Error: " + err.detail);
      return;
    }

    const result = await res.json();
    alert("Class marked as completed.");

    // Update UI without reloading page
    setClasses((prev) =>
      prev.map((c) =>
        c.id === classId ? { ...c, status: "Completed" } : c
      )
    );
  } catch (error) {
    console.error(error);
    alert("Error completing class.");
  }
}

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <div>
      <Navbar />

      <div
        className="welcome-section"
        style={{ backgroundColor: "#007bff", color: "#fff", padding: "1rem" }}
      >
        <h2>Welcome back, {user?.name || "Coordinator"}</h2>
      </div>

     {/* Coverage section */}
        <div style={coverageCard}>
          <h2 style={coverageHeader}>Subject Coverage</h2>
          <table style={coverageTable}>
            <thead>
              <tr>
                <th style={thStyle}>Subject</th>
                <th style={thStyle}>Classes</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(coverage).map(([subject, count]) => (
                <tr key={subject}>
                  <td style={tdStyle}>{subject}</td>
                  <td style={{ ...tdStyle, textAlign: 'center', fontWeight: 'bold', color: '#1976D2' }}>{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      {/* Classes Table */}
      <h2 style={{ marginTop: "30px" }}>All Approved Classes</h2>

      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Subject</th>
            <th style={thStyle}>Tutor</th>
            <th style={thStyle}>Mode</th>
            <th style={thStyle}>Room / Meeting Link</th>
            <th style={thStyle}>Timeslot</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Details / Actions</th>
          </tr>
        </thead>

        <tbody>
          {classes.sort((a, b) => {
                // Parse the start time strings into Date objects
                const timeA = new Date(a.timeslot.start);
                const timeB = new Date(b.timeslot.start);
                // Return a negative value if A should come before B (earlier time)
                return timeA - timeB;
              }).map((cls) => (
            <>
              {/* Main Row */}
              <tr key={cls.id}>
                <td style={tdStyle}>{cls.id}</td>
                <td style={tdStyle}>{cls.subject}</td>
                <td style={tdStyle}>{cls.tutor_name}</td>
                <td style={tdStyle}>{cls.delivery_mode}</td>
                <td style={tdStyle}>{cls.room || "-"}</td>

                <td style={tdStyle}>
                  {cls.timeslot
                    ? `${formatTime(cls.timeslot.start)} → ${formatTime(cls.timeslot.end)}`
                    : "-"}
                </td>

              <td style={tdStyle}>
                {cls.status}
              </td>

              <td style={tdStyle}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  {/* View/Hide Students Button */}
                  <button style={btnSecondary} onClick={() => toggleRow(cls.id)}>
                    {expandedRows[cls.id] ? "Hide Details" : "View Details"}
                  </button>

                  {/* Complete Button (ONLY if Approved) */}
                  {cls.status === "Approved" && (
                    <button
                      style={btnComplete} // Using new style for professional look
                      onClick={() => completeClass(cls.id)}
                    >
                      Complete
                    </button>
                  )}
                </div>
              </td>
              </tr>

              {/* Expanded Student List */}
              {expandedRows[cls.id] && (
                <tr>
                  {/* colspan must be 8 for the 8 columns */}
                  <td colSpan="8" style={expandedRowContainer}>
                    <strong>Enrolled Students:</strong>

                    {cls.enrolled_students.length === 0 ? (
                      <p style={{ marginTop: "5px" }}>No students enrolled in this class.</p>
                    ) : (
                      <div style={studentListContainer}>
                        {cls.enrolled_students.map((stu) => (
                          <div key={stu.id} style={studentListItem}>
                            <span style={{ fontWeight: '600', color: '#1976D2' }}>ID: {stu.id}</span>
                            <span>{stu.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </td>
                </tr>
                )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// A new style for the Complete button, using a vibrant green, but with modern styling
const btnComplete = {
  padding: "8px 12px",
  background: "#28a745", // Green
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontWeight: "bold",
  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
};

// Container for the expanded row content
const expandedRowContainer = {
  padding: "15px",
  background: "#eef4ff", // Very light blue background
  borderTop: "2px solid #007bff", // Strong blue line to separate from main row
};

// Container for the student list (using flex wrap for practical display)
const studentListContainer = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px 20px', // Vertical and horizontal spacing
  marginTop: '10px',
  padding: '5px 0',
};

// Styling for each individual student item
const studentListItem = {
  padding: '8px 12px',
  backgroundColor: '#fff',
  border: '1px solid #cce5ff', // Light blue border
  borderRadius: '6px',
  display: 'flex',
  flexDirection: 'column',
  minWidth: '200px', // Ensures readability
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
};

const btnPrimary = {
  padding: "8px 12px",
  background: "#4285F4", // Vibrant Blue
  color: "white",
  border: "none",
  borderRadius: "4px", // Subtle rounding
  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)", // Slight shadow for depth
  cursor: "pointer",
  marginRight: "10px",
};

const btnSecondary = {
  padding: "8px 12px",
  background: "white",
  color: "#4285F4", // Blue text
  border: "1px solid #4285F4", // Blue border
  borderRadius: "4px",
  cursor: "pointer",
};

const thStyle = {
  padding: "10px",
  background: "#f0f8ff", // Very light blue background
  color: "#1976D2", // Darker blue text for contrast
  borderBottom: "2px solid #1976D2", // Solid blue line
  textAlign: "left",
};

const tdStyle = {
  padding: "10px",
  borderBottom: "1px solid #e3f2fd", // Very light blue separator
};

function formatTime(iso) {
  const date = new Date(iso);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const coverageCard = {
  padding: "15px",
  border: "1px solid #e3f2fd", // Light blue border
  borderRadius: "8px",
  backgroundColor: "#ffffff",
  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
  marginTop: "20px",
  marginBottom: "20px",
};

const coverageHeader = {
  fontSize: "1.2em",
  color: "#1976D2", // Primary Blue
  marginBottom: "10px",
  borderBottom: "2px solid #e3f2fd",
  paddingBottom: "8px",
};

const coverageTable = {
  width: "100%",
  borderCollapse: "collapse", // Ensures no double borders
};