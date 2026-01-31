import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  GoogleAuthProvider
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

import background from "./assets/background.jpg";

import StudentDashboard from "./dashboards/StudentDashboard";
import TeacherDashboard from "./dashboards/TeacherDashboard";
import AdminDashboard from "./dashboards/AdminDashboard";
import SuperAdminDashboard from "./dashboards/SuperAdminDashboard";

const googleProvider = new GoogleAuthProvider();

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState(null);
  const [isSignup, setIsSignup] = useState(false);

  // login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // signup
  const [fullName, setFullName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupRole, setSignupRole] = useState("STUDENT");

  /* ================= ROLE ================= */

  const fetchUserRole = async (uid) => {
    const snap = await getDoc(doc(db, "users", uid));
    return snap.exists() ? snap.data().role : "STUDENT";
  };

  /* ================= LOGIN ================= */

  const login = async () => {
    try {
      const cred = await signInWithEmailAndPassword(
        auth,
        email.trim().toLowerCase(),
        password
      );
      setRole(await fetchUserRole(cred.user.uid));
      setLoggedIn(true);
    } catch {
      alert("Invalid email or password");
    }
  };

  /* ================= GOOGLE ================= */

  const continueWithGoogle = async () => {
    const res = await signInWithPopup(auth, googleProvider);
    const ref = doc(db, "users", res.user.uid);
    const snap = await getDoc(ref);

    if (!snap.exists()) {
      await setDoc(ref, {
        name: res.user.displayName,
        email: res.user.email,
        role: "STUDENT",
        provider: "google",
        createdAt: new Date().toISOString()
      });
      setRole("STUDENT");
    } else {
      setRole(snap.data().role);
    }

    setLoggedIn(true);
  };

  /* ================= SIGNUP ================= */

  const signup = async () => {
    if (!fullName || !signupEmail || !signupPassword) {
      alert("All fields are required");
      return;
    }

    try {
      const cred = await createUserWithEmailAndPassword(
        auth,
        signupEmail.trim().toLowerCase(),
        signupPassword
      );

      await setDoc(doc(db, "users", cred.user.uid), {
        name: fullName,
        email: signupEmail,
        role: signupRole,
        provider: "password",
        createdAt: new Date().toISOString()
      });

      setRole(signupRole);
      setLoggedIn(true);
    } catch (e) {
      alert(e.message);
    }
  };

  const logout = async () => {
    await signOut(auth);
    setLoggedIn(false);
    setRole(null);
  };

  /* ================= AUTH CARD ================= */

  const AuthCard = ({ children }) => (
    <div style={styles.card}>
      {children}
    </div>
  );

  /* ================= SIGNUP PAGE ================= */

  if (!loggedIn && isSignup) {
    return (
      <div style={styles.page}>
        <div style={styles.leftPanel}>
          <AuthCard>
            <h2>Create an account</h2>
            <p style={styles.subtitle}>Sign up to get started</p>

            <label>Full Name</label>
            <input
              style={styles.input}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />

            <label>Email</label>
            <input
              style={styles.input}
              value={signupEmail}
              onChange={(e) => setSignupEmail(e.target.value)}
            />

            <label>Password</label>
            <input
              type="password"
              style={styles.input}
              value={signupPassword}
              onChange={(e) => setSignupPassword(e.target.value)}
            />

            <label>Role</label>
            <select
              style={styles.input}
              value={signupRole}
              onChange={(e) => setSignupRole(e.target.value)}
            >
              <option value="STUDENT">Student</option>
              <option value="TEACHER">Teacher</option>
            </select>

            <button style={styles.primaryBtn} onClick={signup}>
              Sign up
            </button>

            <p style={styles.switch}>
              Already have an account?{" "}
              <span onClick={() => setIsSignup(false)} style={styles.link}>
                Log in
              </span>
            </p>
          </AuthCard>
        </div>
      </div>
    );
  }

  /* ================= LOGIN PAGE ================= */

  if (!loggedIn) {
    return (
      <div style={styles.page}>
        <div style={styles.leftPanel}>
          <AuthCard>
            <label>Email</label>
            <input
              style={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>
            <input
              type="password"
              style={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button style={styles.primaryBtn} onClick={login}>
              Sign in
            </button>

            <button style={styles.googleBtn} onClick={continueWithGoogle}>
              Continue with Google
            </button>

            <div style={styles.divider}>OR</div>

            <p style={styles.switch}>
              Don’t have an account?{" "}
              <span onClick={() => setIsSignup(true)} style={styles.link}>
                Sign up
              </span>
            </p>
          </AuthCard>
        </div>
      </div>
    );
  }

  /* ================= DASHBOARDS ================= */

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

/* ================= STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    backgroundImage: `url(${background})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex"
  },

  /* LEFTMOST PANE */
  leftPanel: {
    width: 460,
    minHeight: "100vh",
    background: "rgba(255,255,255,0.96)",
    boxShadow: "10px 0 30px rgba(0,0,0,0.25)",

    /* 🔥 KEY PART */
    display: "flex",
    alignItems: "center",       // vertical centering
    justifyContent: "flex-start",
    paddingLeft: 32
  },

  /* LOGIN CARD */
  card: {
    maxWidth: 360,
    width: "100%"
  },

  subtitle: {
    marginBottom: 24,
    color: "#6b7280"
  },

  input: {
    width: "100%",
    padding: 12,
    borderRadius: 10,
    border: "1px solid #e5e7eb",
    marginBottom: 18
  },

  primaryBtn: {
    width: "100%",
    padding: 14,
    borderRadius: 12,
    background: "#000",
    color: "#fff",
    border: "none",
    marginBottom: 14,
    cursor: "pointer"
  },

  googleBtn: {
    width: "100%",
    padding: 14,
    borderRadius: 12,
    border: "1px solid #e5e7eb",
    background: "#fff",
    cursor: "pointer",
    marginBottom: 14
  },

  divider: {
    textAlign: "center",
    margin: "20px 0",
    color: "#6b7280"
  },

  switch: {
    textAlign: "center"
  },

  link: {
    color: "#2563eb",
    cursor: "pointer"
  }
};
