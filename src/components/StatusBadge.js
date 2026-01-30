import React from "react";

export default function StatusBadge({ status }) {
  const styles = {
    SUBMITTED: "bg-yellow-100 text-yellow-800",
    ADMIN_APPROVED: "bg-blue-100 text-blue-800",
    ADMIN_REJECTED: "bg-red-100 text-red-800",
    SUPERADMIN_APPROVED: "bg-green-100 text-green-800",
    SUPERADMIN_REJECTED: "bg-red-200 text-red-900"
  };

  const labels = {
    SUBMITTED: "Submitted",
    ADMIN_APPROVED: "Approved by Admin",
    ADMIN_REJECTED: "Rejected by Admin",
    SUPERADMIN_APPROVED: "Final Approval Granted",
    SUPERADMIN_REJECTED: "Rejected by Superadmin"
  };

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
        styles[status] || "bg-gray-100 text-gray-800"
      }`}
    >
      {labels[status] || status}
    </span>
  );
}
