import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

export default function App() {
  const [rooms, setRooms] = useState(() => {
    const saved = localStorage.getItem("rooms");
    return saved
      ? JSON.parse(saved)
      : [
          { name: "CS Lab 1", block: "Block A", floor: "1st Floor" },
          { name: "Lecture Hall 2", block: "Block B", floor: "2nd Floor" },
          { name: "Seminar Room", block: "Block C", floor: "Ground Floor" },
          { name: "Library", block: "Block D", floor: "3rd Floor" },
        ];
  });

  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [newRoom, setNewRoom] = useState({ name: "", block: "", floor: "" });

  useEffect(() => {
    localStorage.setItem("rooms", JSON.stringify(rooms));
  }, [rooms]);

  // 🔍 Filter rooms by search
  const filteredRooms = rooms.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.block.toLowerCase().includes(search.toLowerCase())
  );

  // ➕ Add Room
  const addRoom = () => {
    if (!newRoom.name || !newRoom.block || !newRoom.floor)
      return alert("Please fill all fields");

    setRooms([...rooms, newRoom]);
    setNewRoom({ name: "", block: "", floor: "" });
    setShowModal(false);
  };

  // ❌ Delete Room
  const deleteRoom = (index) => {
    if (window.confirm("Are you sure you want to delete this room?")) {
      const updated = rooms.filter((_, i) => i !== index);
      setRooms(updated);
    }
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      {/* Header */}
      <div className="header">
        <h1>🏫 Room Finder</h1>
        <div className="controls">
          <input
            type="text"
            placeholder="Search room..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️" : "🌙"}
          </button>
          <button onClick={() => setShowModal(true)}>➕ Add Room</button>
        </div>
      </div>

      {/* Room List */}
      <div className="room-list">
        {filteredRooms.length > 0 ? (
          filteredRooms.map((room, index) => (
            <motion.div
              key={index}
              className="room-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div>
                <h3>{room.name}</h3>
                <p>🏢 {room.block}</p>
                <p>🔑 {room.floor}</p>
              </div>
              <button
                className="delete-btn"
                onClick={() => deleteRoom(index)}
                title="Delete Room"
              >
                ❌
              </button>
            </motion.div>
          ))
        ) : (
          <p className="no-result">No rooms found.</p>
        )}
      </div>

      {/* Add Room Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="modal"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <h2>Add New Room</h2>
              <input
                type="text"
                placeholder="Room name"
                value={newRoom.name}
                onChange={(e) =>
                  setNewRoom({ ...newRoom, name: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Block"
                value={newRoom.block}
                onChange={(e) =>
                  setNewRoom({ ...newRoom, block: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Floor"
                value={newRoom.floor}
                onChange={(e) =>
                  setNewRoom({ ...newRoom, floor: e.target.value })
                }
              />
              <div className="modal-buttons">
                <button onClick={addRoom}>Add</button>
                <button onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="footer">© 2025 UniNav System</div>
    </div>
  );
}
