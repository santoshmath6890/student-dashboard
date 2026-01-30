import React, { useState } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "./Dashboards/firebase";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userEmail, setUserEmail] = useState("");

  const [loading, setLoading] = useState(false);

  // ---------------- ROLE FETCH (LOGIN ONLY) ----------------
  const fetchUserRole = async (uid) => {
    const snap = await getDoc(doc(db, "users", uid));
    if (snap.exists()) return snap.data().role;
    return "STUDENT"; // fallback safety
  };

  // ---------------- LOGIN ----------------
  const login = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      setUserEmail(userCred.user.email);
      const r = await fetchUserRole(userCred.user.uid);
      setRole(r);
      setLoggedIn(true);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ---------------- FAST SIGNUP (OPTIMISTIC REDIRECT) ----------------
  const signup = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);

      // 🚀 FAST UI REDIRECT
      setUserEmail(userCred.user.email);
      setRole("STUDENT");
      setLoggedIn(true);

      // 🔁 Firestore write in background (non-blocking UX)
      setDoc(doc(db, "users", userCred.user.uid), {
        email: userCred.user.email,
        role: "STUDENT",
        createdAt: new Date().toISOString()
      });

    } catch (err) {
      alert(err.message);
      setLoggedIn(false);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await signOut(auth);
    setLoggedIn(false);
    setRole(null);
    setEmail("");
    setPassword("");
    setUserEmail("");
  };

  // ---------------- UI ----------------

  if (!loggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
        <div className="bg-white p-10 rounded-3xl shadow-2xl w-96">
          <h2 className="text-3xl font-extrabold mb-2 text-center text-indigo-700">Student Portal</h2>
          <p className="text-sm text-gray-500 mb-8 text-center">Login or Sign Up</p>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-3 rounded-lg mb-4"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-3 rounded-lg mb-6"
          />

          <button
            onClick={login}
            disabled={loading}
            className={`w-full py-3 rounded-xl mb-4 text-white ${loading ? "bg-gray-400" : "bg-indigo-600"}`}
          >
            {loading ? "Please wait..." : "Login"}
          </button>

          <button
            onClick={signup}
            disabled={loading}
            className={`w-full py-3 rounded-xl text-white ${loading ? "bg-gray-400" : "bg-emerald-500"}`}
          >
            {loading ? "Creating account..." : "Sign Up (Student)"}
          </button>
        </div>
      </div>
    );
  }

  // ---------------- DASHBOARD PLACEHOLDER ----------------

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-[500px] text-center">
        <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-600">Email: {userEmail}</p>
        <p className="text-gray-600 mb-6">Role: {role}</p>

        <button onClick={logout} className="bg-red-500 text-white px-6 py-2 rounded-xl">
          Logout
        </button>
      </div>
    </div>
  );
}
