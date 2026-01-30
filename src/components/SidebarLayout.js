export default function SidebarLayout({
  title,
  tabs,
  activeTab,
  setActiveTab,
  onLogout,
  children
}) {
  return (
    <div className="h-screen flex bg-gray-100">
      <aside className="w-64 bg-orange-500 text-white flex flex-col">
        <div className="p-6 text-xl font-bold border-b border-orange-400">
          {title}
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-4 py-2 rounded-lg ${
                activeTab === tab
                  ? "bg-white text-orange-600 font-semibold"
                  : "hover:bg-orange-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-orange-400">
          <button
            onClick={onLogout}
            className="w-full bg-red-600 hover:bg-red-700 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-auto">
        <h1 className="text-2xl font-bold mb-6">{activeTab}</h1>
        <div className="bg-white rounded-xl shadow p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
