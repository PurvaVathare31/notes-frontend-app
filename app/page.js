"use client";
import { useState } from "react";

export default function SaaSNotesFrontend() {
  const [token, setToken] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");

  // Login function
  async function handleLogin() {
    try {
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.token) {
        setToken(data.token);
        fetchNotes(data.token);
      } else {
        alert("Invalid login");
      }
    } catch (err) {
      console.error(err);
    }
  }

  // Fetch notes
  async function fetchNotes(jwt) {
    const res = await fetch("http://localhost:5000/notes", {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    const data = await res.json();
    setNotes(data);
  }

  // Add new note
  async function addNote() {
    const res = await fetch("http://localhost:5000/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content: newNote }),
    });
    const data = await res.json();
    setNotes([...notes, data]);
    setNewNote("");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md text-center">
        {!token ? (
          <>
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Login</h1>
            <input
              className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              onClick={handleLogin}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Login
            </button>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold mb-6 text-gray-800">My Notes</h1>
            <ul className="mb-6 text-left">
              {notes.map((note, idx) => (
                <li key={idx} className="p-2 border-b text-gray-700">
                  {note.content}
                </li>
              ))}
            </ul>
            <input
              className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              type="text"
              placeholder="Write a new note..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
            />
            <button
              onClick={addNote}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition mb-3"
            >
              Add Note
            </button>
            <button
              onClick={() => setToken(null)}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
