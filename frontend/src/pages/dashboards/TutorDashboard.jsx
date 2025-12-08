import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../auth/AuthContext";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function TutorDashboard() {
  const { user } = useContext(AuthContext);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  console.log("TutorDashboard mounted. User from context:", user);

  useEffect(() => {
    if (!user?.id) {
      console.error("❌ No user ID found in AuthContext.");
      return;
    }

    console.log(`Fetching dashboard for tutor ${user.id}...`);

    axios
      .get(`http://localhost:8000/tutors/${user.id}/dashboard`)
      .then((res) => {
        console.log("✔ Dashboard data received:", res.data);
        setSummary(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Error loading tutor dashboard:", err);
        setLoading(false);
      });
  }, [user]);

  if (loading) return <p>Loading dashboard...</p>;
  if (!summary) return <p>Failed to load dashboard data.</p>;

  console.log("Current Summary is", summary);

  return (
    <div className="tutor-dashboard">
      {/* Role-specific navbar */}
      <Navbar />

      {/* Welcome section */}
      <div
        className="welcome-section"
        style={{ backgroundColor: "#007bff", color: "#fff", padding: "1rem" }}
      >
        <h2>Welcome back, {user?.name || "Tutor"}</h2>
      </div>

      {/* Quick stats */}
      <div className="dashboard-summary" style={{ padding: "1rem" }}>
        <h3 style={sectionHeader}>Quick Stats</h3>
          <div className="stats-grid" style={statsGrid}>
            {/* Card 1: Upcoming Classes */}
            <div className="stat-card" style={statCard}>
              <h4 style={statHeader}>Upcoming Classes</h4>
              <p style={statValue}>{summary?.quick_stats?.upcoming_classes || 0}</p>
            </div>
            {/* Card 2: Pending Reports */}
            <div className="stat-card" style={statCard}>
              <h4 style={statHeader}>Pending Reports</h4>
              <p style={statValue}>{summary?.quick_stats?.pending_reports || 0}</p>
            </div>
            {/* Card 3: Total Active Students */}
            <div className="stat-card" style={statCard}>
              <h4 style={statHeader}>Total Active Students</h4>
              <p style={statValue}>{summary?.quick_stats?.total_students || 0}</p>
            </div>
          </div>

        {/* Upcoming Classes List */}
        <h3 style={{ ...sectionHeader, marginTop: "20px" }}>Upcoming Classes</h3>

        {summary?.upcoming_classes_detail?.length > 0 ? (
          <table
            className="upcoming-classes-table"
            style={{
              width: "90%",
              margin: "0 auto",
              borderCollapse: "separate",
              borderSpacing: "0 10px",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f4f4f4" }}>
                <th style={thStyle}>Subject</th>
              <th style={thStyle}>Timeslot</th>
              <th style={thStyle}>Delivery</th>
              <th style={thStyle}>Room / Link</th>
              </tr>
            </thead>

            <tbody>
              {summary.upcoming_classes_detail.sort((a, b) => {
                // Parse the start time strings into Date objects
                const timeA = new Date(a.timeslot.start);
                const timeB = new Date(b.timeslot.start);
                // Return a negative value if A should come before B (earlier time)
                return timeA - timeB;
              }).map((cls) => {
                const start = new Date(cls.timeslot.start);
                const end = new Date(cls.timeslot.end);

                const formattedDate = start.toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                });

                const formattedStart = start.toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                });

                const formattedEnd = end.toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                });

                return (
            <tr
              key={cls.id}
                    >
                      <td style={tdStyle}>{cls.subject}</td>

                      <td style={tdStyle}>
                        {formattedDate} — {formattedStart} to {formattedEnd}
                      </td>

                      <td style={{ ...tdStyle, textTransform: "capitalize" }}>
                        {cls.delivery_mode}
                      </td>

                      <td style={tdStyle}>
                        {cls.delivery_mode === "offline" ? (
                          cls.room || ""
                        ) : (
                          <a href={cls.meeting_link} style={{ color: '#4285F4', textDecoration: 'none' }}>
                            {cls.meeting_link ? "Join Link" : ""}
                          </a>
                        )}
                      </td>
                    </tr>
                  );
              })}
            </tbody>
          </table>
        ) : (
          <p>No upcoming classes</p>
        )}
      </div>
    </div>
  );
}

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

const sectionHeader = {
  color: "#1976D2", // Consistent Darker Blue
  marginBottom: "15px",
  fontSize: "1.5em",
};

const statsGrid = {
  display: "flex",
  gap: "1rem",
  justifyContent: "space-between",
};

const statCard = {
  flex: 1, // Makes cards take equal width
  padding: "1.5rem",
  borderRadius: "8px",
  backgroundColor: "#f0f8ff", // Light blue background
  border: "1px solid #e3f2fd", // Light blue border
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)", // Subtle shadow
  textAlign: "center",
};

const statHeader = {
  fontSize: "0.9em",
  color: "#6c757d", // Muted text for the label
  marginBottom: "5px",
};

const statValue = {
  fontSize: "2.5em",
  fontWeight: "bold",
  color: "#4285F4", // Vibrant Blue for the value
  margin: "0",
};