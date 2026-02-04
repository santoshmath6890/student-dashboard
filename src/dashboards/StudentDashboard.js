import { useState } from "react";
import SidebarLayout from "../components/SidebarLayout";

export default function StudentDashboard({ onLogout }) {
  const tabs = [
    "Dashboard",
    "Courses",
    "Grades",
    "Schedule",
    "Assignments"
  ];

  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <SidebarLayout
      title="EduPortal"
      subtitle="Student Dashboard"
      tabs={tabs}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      onLogout={onLogout}
    >
      {/* DASHBOARD VIEW */}
      {activeTab === "Dashboard" && (
        <>
          {/* Welcome Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 mb-6">
            <h1 className="text-2xl font-semibold">
              Welcome back, John!
            </h1>
            <p className="text-sm opacity-90 mt-1">
              Here's what's happening with your courses today.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <StatCard title="Active Courses" value="5" />
            <StatCard title="Completed Assignments" value="12" />
            <StatCard title="Pending Assignments" value="3" />
            <StatCard title="Attendance Rate" value="94%" />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card title="Grade Overview">
              <ChartPlaceholder />
            </Card>

            <Card title="Attendance Trend">
              <ChartPlaceholder />
            </Card>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card title="Upcoming Classes">
              <ListItem
                title="AutoDesk"
                subtitle="9:00 AM – 10:30 AM · Room 301"
              />
              <ListItem
                title="BIM Lab"
                subtitle="11:00 AM – 12:30 PM · Lab 2"
              />
              <ListItem
                title="CADD Design"
                subtitle="2:00 PM – 3:30 PM · Room 205"
              />
            </Card>

            <Card title="Recent Announcements">
              <Announcement
                title="Mid-term Exam Schedule Released"
                date="Jan 28, 2026"
                type="important"
              />
              <Announcement
                title="Library Hours Extended"
                date="Jan 27, 2026"
                type="info"
              />
              <Announcement
                title="Guest Lecture on Quantum Physics"
                date="Jan 26, 2026"
                type="event"
              />
            </Card>
          </div>
        </>
      )}

      {/* PLACEHOLDER VIEWS */}
      {activeTab !== "Dashboard" && (
        <div className="bg-white border rounded-xl p-8 text-gray-500 italic">
          {activeTab} module will be available soon.
        </div>
      )}
    </SidebarLayout>
  );
}

/* ---------- Components ---------- */

function StatCard({ title, value }) {
  return (
    <div className="bg-white border rounded-xl p-5 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-semibold text-gray-900 mt-2">
        {value}
      </p>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white border rounded-xl shadow-sm p-6">
      <h2 className="text-sm font-semibold text-gray-700 mb-4">
        {title}
      </h2>
      {children}
    </div>
  );
}

function ChartPlaceholder() {
  return (
    <div className="h-56 bg-gray-50 border rounded-lg flex items-center justify-center text-gray-400 text-sm">
      Chart will be rendered here
    </div>
  );
}

function ListItem({ title, subtitle }) {
  return (
    <div className="p-4 rounded-lg bg-gray-50 mb-3 last:mb-0">
      <p className="font-medium text-gray-800">{title}</p>
      <p className="text-sm text-gray-500">{subtitle}</p>
    </div>
  );
}

function Announcement({ title, date, type }) {
  const badgeStyles = {
    important: "bg-red-100 text-red-600",
    info: "bg-blue-100 text-blue-600",
    event: "bg-purple-100 text-purple-600"
  };

  return (
    <div className="flex justify-between items-start p-4 rounded-lg bg-gray-50 mb-3 last:mb-0">
      <div>
        <p className="font-medium text-gray-800">{title}</p>
        <p className="text-sm text-gray-500">{date}</p>
      </div>
      <span
        className={`text-xs px-2 py-1 rounded-full ${badgeStyles[type]}`}
      >
        {type}
      </span>
    </div>
  );
}
