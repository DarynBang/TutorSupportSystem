import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../auth/AuthContext";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function AdminPage() {
  const { user } = useContext(AuthContext);

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form state
  const [newRoomId, setNewRoomId] = useState("");
  const [newCapacity, setNewCapacity] = useState("");

  const [editRoomId, setEditRoomId] = useState("");
  const [editCapacity, setEditCapacity] = useState("");

  useEffect(() => {
    if (!user?.id) {
      console.error("❌ No user ID found in AuthContext.");
      return;
    }
    fetchRooms();
  }, [user]);

  // Fetch all rooms
  async function fetchRooms() {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:8000/admin/rooms");
      setRooms(res.data);
    } catch (err) {
      console.error("Error loading rooms:", err);
    } finally {
      setLoading(false);
    }
  }

  // Add room
  async function handleAddRoom() {
    if (!newRoomId.trim() || !newCapacity) {
      alert("Please enter room ID and capacity.");
      return;
    }

    try {
      await axios.post("http://localhost:8000/admin/rooms", {
        room_id: newRoomId,
        capacity: parseInt(newCapacity),
      });

      alert("Room added successfully!");
      setNewRoomId("");
      setNewCapacity("");
      fetchRooms();
    } catch (err) {
      console.error(err);
      alert("Failed to add room.");
    }
  }

  // Edit room
  async function handleEditRoom() {
    if (!editRoomId || !editCapacity) {
      alert("Select a room and enter new capacity.");
      return;
    }

    try {
      await axios.put(`http://localhost:8000/admin/rooms/${editRoomId}`, {
        capacity: parseInt(editCapacity),
      });

      alert("Room updated successfully!");
      setEditRoomId("");
      setEditCapacity("");
      fetchRooms();
    } catch (err) {
      console.error(err);
      alert("Failed to update room.");
    }
  }


  if (loading) return <div>Loading admin dashboard...</div>;

  return (
    <div className="max-w-6xl mx-auto my-12 p-8 bg-white shadow-xl rounded-lg">
      <Navbar />

      {/* Welcome section */}
      <div
        className="welcome-section mb-10 rounded-lg shadow-md"
        style={{ backgroundColor: "#007bff", color: "#fff", padding: "1.5rem" }}
      >
        <h1 className="text-3xl font-bold">
          Welcome back, {user?.name || "Admin"} 👋
        </h1>
      </div>

      {/* ====================== SYSTEM STATUS SECTION ====================== */}
      <section className="mb-10 p-6 border rounded-lg shadow-sm bg-gray-50">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">⚙️ System Integrations</h2>

        {/* System Status List (Adjusted) */}
        <div style={statusCard}>
          <h3 style={statusHeader}>External System Connectivity</h3>
          <ul style={statusList}>
            {/* Item 1: HCMUT_SSO */}
            <li style={statusListItem}>
              <span style={statusLabel}>HCMUT_SSO</span>
              <span style={statusBadge(false)}>
                Not Integrated
              </span>
            </li>
            {/* Item 2: HCMUT_DATACORE */}
            <li style={statusListItem}>
              <span style={statusLabel}>HCMUT_DATACORE</span>
              <span style={statusBadge('mock')}>
                Mock
              </span>
            </li>
            {/* Item 3: HCMUT_LIBRARY */}
            <li style={statusListItem}>
              <span style={statusLabel}>HCMUT_LIBRARY</span>
              <span style={statusBadge(false)}>
                Not Integrated
              </span>
            </li>
          </ul>
        </div>

        <button
          style={btnSecondary} // Applied custom style
          onClick={() => alert("Roles & access management not implemented.")}
        >
          Manage System Roles & Access
        </button>
      </section>

      {/* ====================== ROOM MANAGEMENT ====================== */}
      <section className="mb-12 p-6 border rounded-lg shadow-sm">
        <h2 className="text-2xl font-bold mb-5 text-gray-800">🏢 Room Management</h2>

        {/* Add Room */}
        <div className="bg-white p-6 rounded-lg border-2 border-dashed border-blue-200 mb-8">
          <h3 className="text-xl font-semibold mb-3 text-blue-700">➕ Add New Room</h3>
          <div className="flex flex-wrap items-center space-y-3 md:space-y-0">
            <input
              type="text"
              placeholder="Room ID (e.g., A101)"
              className="border border-gray-300 p-3 rounded mr-3 w-full md:w-auto flex-grow"
              value={newRoomId}
              onChange={(e) => setNewRoomId(e.target.value)}
            />
            <input
              type="number"
              placeholder="Capacity (e.g., 30)"
              className="border border-gray-300 p-3 rounded mr-3 w-full md:w-auto flex-grow"
              value={newCapacity}
              onChange={(e) => setNewCapacity(e.target.value)}
            />
            <button
              style={btnPrimary} // Applied custom style (Green)
              onClick={handleAddRoom}
              className="w-full md:w-auto"
            >
              Add Room
            </button>
          </div>
        </div>

        {/* Edit Room */}
        <div className="bg-white p-6 rounded-lg border-2 border-dashed border-green-200 mb-10">
          <h3 className="text-xl font-semibold mb-3 text-green-700">✏️ Edit Room Capacity</h3>

          <div className="flex flex-wrap items-center space-y-3 md:space-y-0">
            <select
              className="border border-gray-300 p-3 rounded mr-3 w-full md:w-auto flex-grow"
              value={editRoomId}
              onChange={(e) => setEditRoomId(e.target.value)}
            >
              <option value="">Select Room</option>
              {rooms.map((r) => (
                <option key={r.room_id} value={r.room_id}>{r.room_id}</option>
              ))}
            </select>

            <input
              type="number"
              placeholder="New Capacity"
              className="border border-gray-300 p-3 rounded mr-3 w-full md:w-auto flex-grow"
              value={editCapacity}
              onChange={(e) => setEditCapacity(e.target.value)}
            />
            <button
              style={btnPrimary} // Applied custom style (Green)
              onClick={handleEditRoom}
              className="w-full md:w-auto"
            >
              Update Capacity
            </button>
          </div>
        </div>

        {/* Room Table */}
        <h3 className="text-xl font-semibold mb-3 text-gray-800">Current Rooms</h3>
        <div className="overflow-x-auto border rounded-lg shadow-md">
          <table className="min-w-full bg-white">
            <thead>
              <tr>
                <th style={thStyle}>Room ID</th>
                <th style={thStyle}>Capacity</th>
                <th style={thStyle}>Actions (for View/Delete/...)</th>
              </tr>
            </thead>

            <tbody>
              {rooms.map((room) => (
                <tr
                  key={room.room_id}
                  className="hover:bg-gray-50 transition duration-150 ease-in-out"
                >
                  <td style={tdStyle} className="font-mono text-gray-700">{room.room_id}</td>
                  <td style={tdStyle}>{room.capacity}</td>
                  <td style={tdStyle} className="space-x-2">
                    {/* Add action buttons here if needed, e.g., Delete, View */}
                    <span className="text-sm text-gray-500">N/A</span>
                  </td>
                </tr>
              ))}
              {rooms.length === 0 && (
                <tr>
                  <td colSpan="3" className="text-center p-4 text-gray-500 italic">No rooms currently added.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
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

const statusCard = {
  padding: '20px',
  border: '1px solid #e9ecef',
  borderRadius: '10px',
  backgroundColor: '#fff',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
  maxWidth: '500px', // Prevents it from stretching too wide
  margin: '20px auto', // Centers the card
};

const statusHeader = {
  fontSize: '1.25rem',
  fontWeight: '600',
  color: '#007bff', // Primary Blue
  marginBottom: '15px',
  borderBottom: '2px solid #eef4ff',
  paddingBottom: '10px',
};

const statusList = {
  listStyle: 'none',
  padding: '0',
  margin: '0',
};

const statusListItem = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px 0',
  borderBottom: '1px solid #f8f9fa', // Very light separator
};

const statusLabel = {
  fontWeight: '500',
  fontSize: '1rem',
  color: '#343a40',
};

// Functional style to generate badges based on status (e.g., true for integrated)
const statusBadge = (isIntegrated) => {
  let color, background;

  if (isIntegrated === true) {
    // Green for Active/Integrated
    color = '#155724';
    background = '#d4edda';
  } else if (isIntegrated === 'mock') {
    // Blue for Mock/Development status
    color = '#004085';
    background = '#cce5ff';
  } else {
    // Red/Orange for Not Integrated/Error
    color = '#721c24';
    background = '#f8d7da';
  }

  return {
    color: color,
    backgroundColor: background,
    padding: '6px 12px',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    minWidth: '120px',
    textAlign: 'center',
  };
};
