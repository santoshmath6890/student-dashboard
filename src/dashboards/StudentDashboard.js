import { useState } from "react";
import SidebarLayout from "../components/SidebarLayout";
import ApplyForAdmission from "../components/ApplyForAdmission";
import StudentApplicationStatus from "../components/StudentApplicationStatus";

export default function StudentDashboard({ onLogout }) {
  const tabs = [
    "Apply for Admission",
    "Application Status"
  ];
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <SidebarLayout
      title="Student Dashboard"
      tabs={tabs}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      onLogout={onLogout}
    >
      {activeTab === "Apply for Admission" && <ApplyForAdmission />}
      {activeTab === "Application Status" && <StudentApplicationStatus />}
      {(activeTab === "Courses" ||
        activeTab === "Exams" ||
        activeTab === "Classes") && (
        <p className="text-gray-500 italic">
          {activeTab} will be available soon.
        </p>
      )}
    </SidebarLayout>
  );
}
