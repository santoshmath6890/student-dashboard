import React, { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  query,
  where,
  updateDoc,
  doc
} from "firebase/firestore";
import { db } from "../firebase";
import StatusBadge from "./StatusBadge";

export default function SuperAdminApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadApplications = async () => {
    setLoading(true);
    const q = query(
      collection(db, "applications"),
      where("status", "==", "ADMIN_APPROVED")
    );
    const snap = await getDocs(q);
    setApps(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    setLoading(false);
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const updateStatus = async (id, status) => {
    await updateDoc(doc(db, "applications", id), {
      status,
      superAdminReviewedAt: new Date().toISOString()
    });
    loadApplications();
  };

  if (loading) return <p className="text-gray-500">Loading applications…</p>;
  if (apps.length === 0)
    return <p className="text-gray-500 italic">No applications awaiting approval.</p>;

  return (
    <div className="space-y-6">
      {apps.map(app => (
        <div
          key={app.id}
          className="border rounded-xl p-6 bg-white shadow-sm"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">{app.fullName}</h3>
            <StatusBadge status={app.status} />
          </div>

          {/* Reuse same detail layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            <Detail label="Email" value={app.email} />
            <Detail label="Mobile" value={app.mobile} />
            <Detail label="Qualification" value={app.qualification} />
            <Detail label="Course Applied" value={app.courseApplied} />
            <Detail
              label="Identity Proof"
              value={(app.identityProof || []).join(", ")}
            />
            <Detail label="Proof Number" value={app.identityNumber} />
          </div>

          <div className="mt-6 flex gap-4">
            <button
              onClick={() => updateStatus(app.id, "SUPERADMIN_APPROVED")}
              className="bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded-lg"
            >
              Final Approve
            </button>

            <button
              onClick={() => updateStatus(app.id, "SUPERADMIN_REJECTED")}
              className="bg-red-700 hover:bg-red-800 text-white px-5 py-2 rounded-lg"
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <p>
      <span className="font-medium">{label}:</span>{" "}
      <span className="text-gray-700">{value || "-"}</span>
    </p>
  );
}
