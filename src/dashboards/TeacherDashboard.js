import { useState } from "react";
import SidebarLayout from "../components/SidebarLayout";

export default function TeacherDashboard({ onLogout }) {
  const tabs = ["Students", "Classes", "Subjects"];
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <SidebarLayout
      title="Teacher Dashboard"
      tabs={tabs}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      onLogout={onLogout}
    >
      <p className="text-gray-600">
        {activeTab} management will be available here.
      </p>
    </SidebarLayout>
  );
}
