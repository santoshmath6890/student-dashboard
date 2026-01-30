import { useEffect, useState } from "react";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function AdminApplications() {
  const [applications, setApplications] = useState([]);
  const [comments, setComments] = useState({});

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    const snap = await getDocs(collection(db, "applications"));
    setApplications(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  const handleDecision = async (appId, status) => {
    const comment = comments[appId];

    if (!comment || comment.trim() === "") {
      alert("Admin comment is mandatory.");
      return;
    }

    await updateDoc(doc(db, "applications", appId), {
      status,
      adminComment: comment,
      reviewedAt: new Date().toISOString()
    });

    loadApplications();
  };

  return (
    <div className="space-y-10">
      {applications.map(app => (
        <div
          key={app.id}
          className="border rounded-lg p-6 bg-white"
        >

          {/* ================= APPLICATION DETAILS ================= */}
          <h2 className="text-xl font-bold mb-4">
            {app.fullName}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <Field label="Email" value={app.email} />
            <Field label="Mobile" value={app.mobile} />
            <Field label="Gender" value={app.gender} />
            <Field label="DOB" value={app.dob} />
            <Field label="Qualification" value={app.qualification} />
            <Field label="Course Applied" value={app.courseApplied} />
            <Field label="Status" value={app.status} />
          </div>

          {/* ================= ADMIN COMMENT (ONLY ONCE) ================= */}
          <div className="mt-8 border-t pt-6">
            <label className="block font-semibold mb-2">
              Admin Comment <span className="text-red-600">*</span>
            </label>

            <textarea
              rows={3}
              className="w-full border rounded p-2"
              placeholder="Enter approval / rejection reason"
              value={comments[app.id] || ""}
              onChange={(e) =>
                setComments({ ...comments, [app.id]: e.target.value })
              }
            />

            <div className="flex gap-4 mt-4">
              <button
                onClick={() => handleDecision(app.id, "ADMIN_APPROVED")}
                className="bg-green-600 text-white px-5 py-2 rounded"
              >
                Approve
              </button>

              <button
                onClick={() => handleDecision(app.id, "ADMIN_REJECTED")}
                className="bg-red-600 text-white px-5 py-2 rounded"
              >
                Reject
              </button>
            </div>
          </div>

        </div>
      ))}
    </div>
  );
}

/* ================= HELPER ================= */

function Field({ label, value }) {
  return (
    <p>
      <b>{label}:</b> {value || "-"}
    </p>
  );
}
