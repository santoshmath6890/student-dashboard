import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

import StudentDashboard from "./dashboards/StudentDashboard";
import TeacherDashboard from "./dashboards/TeacherDashboard";
import AdminDashboard from "./dashboards/AdminDashboard";
import SuperAdminDashboard from "./dashboards/SuperAdminDashboard";

import logo from "./assets/logo.jpg";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  /* ================= ROLE FETCH ================= */

  const fetchUserRole = async (uid) => {
    const snap = await getDoc(doc(db, "users", uid));
    return snap.exists() ? snap.data().role : "STUDENT";
  };

  /* ================= AUTH ACTIONS ================= */

  const login = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const userRole = await fetchUserRole(cred.user.uid);
      setRole(userRole);
      setLoggedIn(true);
    } catch (e) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  const signup = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      setLoggedIn(true);
      setRole("STUDENT");

      await setDoc(doc(db, "users", cred.user.uid), {
        email,
        role: "STUDENT",
        createdAt: new Date().toISOString()
      });
    } catch (e) {
      alert(e.message);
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
  };

  /* ================= LOGIN PAGE ================= */

  if (!loggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-orange-100 to-white px-4">
        <div className="bg-white rounded-3xl shadow-xl w-full max-w-sm p-8">
          
          {/* LOGO */}
          <div className="flex justify-center mb-4">
            <img src={logo} alt="Institute Logo" className="h-16" />
          </div>

          {/* TITLE */}
          <h1 className="text-2xl font-bold text-center text-gray-800">
            Student / Staff Login
          </h1>
          <p className="text-sm text-gray-500 text-center mb-6">
            Sign in with your registered email
          </p>

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email address"
            className="w-full border border-gray-300 p-3 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            className="w-full border border-gray-300 p-3 rounded-xl mb-5 focus:outline-none focus:ring-2 focus:ring-orange-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* LOGIN BUTTON */}
          <button
            onClick={login}
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 transition text-white py-3 rounded-xl font-medium mb-3 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login"}
          </button>

          {/* SIGNUP */}
          <button
            onClick={signup}
            disabled={loading}
            className="w-full bg-gray-900 hover:bg-black transition text-white py-3 rounded-xl font-medium"
          >
            Create Student Account
          </button>

          {/* FOOTER */}
          <p className="text-xs text-gray-400 text-center mt-6">
            © {new Date().getFullYear()} Tech Mantra Institute
          </p>
        </div>
      </div>
    );
  }

  /* ================= ROLE ROUTING ================= */

  switch (role) {
    case "STUDENT":
      return <StudentDashboard onLogout={logout} />;
    case "TEACHER":
      return <TeacherDashboard onLogout={logout} />;
    case "ADMIN":
      return <AdminDashboard onLogout={logout} />;
    case "SUPERADMIN":
      return <SuperAdminDashboard onLogout={logout} />;
    default:
      return null;
  }
}
