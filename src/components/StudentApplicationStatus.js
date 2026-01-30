import React, { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { auth, db } from "../firebase";
import StatusBadge from "./StatusBadge";

export default function StudentApplicationStatus() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    const load = async () => {
      const q = query(
        collection(db, "applications"),
        where("studentId", "==", auth.currentUser.uid)
      );
      const snap = await getDocs(q);
      setApps(snap.docs.map(d => d.data()));
    };
    load();
  }, []);

  if (apps.length === 0) {
    return <p className="text-gray-500">No application submitted yet.</p>;
  }

  return (
    <div className="space-y-4">
      {apps.map((app, i) => (
        <div
          key={i}
          className="border rounded-lg p-4 hover:shadow-md transition"
        >
          <p><b>Name:</b> {app.fullName}</p>

          {/* ✅ THIS IS THE EXACT PLACE */}
          <p className="mt-2">
            <b>Status:</b>{" "}
            <StatusBadge status={app.status} />
          </p>
        </div>
      ))}
    </div>
  );
}
