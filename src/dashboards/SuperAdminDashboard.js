import { useState } from "react";
import SidebarLayout from "../components/SidebarLayout";
import SuperAdminApplications from "../components/SuperAdminApplications";

export default function SuperAdminDashboard({ onLogout }) {
  const tabs = ["New Student Applications"];
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <SidebarLayout
      title="SuperAdmin Dashboard"
      tabs={tabs}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      onLogout={onLogout}
    >
      <SuperAdminApplications />
    </SidebarLayout>
  );
}
