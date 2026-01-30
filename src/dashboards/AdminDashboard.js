import { useState } from "react";
import SidebarLayout from "../components/SidebarLayout";
import AdminApplications from "../components/AdminApplications";

export default function AdminDashboard({ onLogout }) {
  const tabs = [
    "Existing Students",
    "New Student Applications",
    "Teachers",
    "Classes"
  ];
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <SidebarLayout
      title="Admin Dashboard"
      tabs={tabs}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      onLogout={onLogout}
    >
      {activeTab === "New Student Applications" && <AdminApplications />}
      {activeTab !== "New Student Applications" && (
        <p className="text-gray-500 italic">
          {activeTab} section coming soon.
        </p>
      )}
    </SidebarLayout>
  );
}
